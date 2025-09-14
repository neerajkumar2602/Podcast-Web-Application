const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/multer");
const Category = require("../models/category");
const User = require("../models/user");
const Podcast = require("../models/podcast");
const router = require("express").Router();

//add-podacst:
// router.post("/add-podcast", authMiddleware, upload, async(req, res)=>{
//     try {
//         const {title, description, category } = req.body;
//     const frontImage = req.files["frontImage"][0].path;
//     const audioFile = req.files["audioFile"][0].path;
//     if(!title || !description || !category || !frontImage || !audioFile){
//         return res.status(400).json({message: "All fields are required"});
//     }
//     const {user} = req;
//     const cat = await Category.findOne({categoryName: category});
//     if(!cat){
//         return res.status(400).json({message: "Invalid category"});
//     }
//     const catid = cat._id;
//     const userid = user._id;
//     const newPodcast = new Podcast({
//         title,
//         description,
//         category:catid,
//         frontImage,
//         audioFile,
//         user:userid,
//     });
//     await newPodcast.save();

//     await Category.findByIdAndUpdate(catid, {
//         $push:{podcasts:newPodcast._id},
//     });
//     await User.findByIdAndUpdate(userid, {
//         $push:{podcasts: newPodcast._id},
//     });
//     return res.status(201).json({message: "Podcast added successfully"});
//     } catch (error) {
//         return res.status(500).json({message:"Failed to add podcast"});
//     }
// });

router.post("/add-podcast", authMiddleware, upload, async (req, res) => {
  try {
    const { title, description, category } = req.body;

    // Check required fields
    if (!title || !description || !category || !req.files["frontImage"] || !req.files["audioFile"]) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Trim category and find (case-insensitive)
    const trimmedCategory = category.trim();
    const cat = await Category.findOne({
      categoryName: { $regex: new RegExp(`^${trimmedCategory}$`, 'i') },
    });

    if (!cat) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const frontImage = req.files["frontImage"][0].path;
    const audioFile = req.files["audioFile"][0].path;
    const userId = req.user._id;

    // Create new podcast
    const newPodcast = new Podcast({
      title,
      description,
      category: cat._id,
      frontImage,
      audioFile,
      user: userId,
    });

    await newPodcast.save();

    // Push podcast to Category and User
    await Category.findByIdAndUpdate(cat._id, {
      $push: { podcasts: newPodcast._id },
    });

    await User.findByIdAndUpdate(userId, {
      $push: { podcasts: newPodcast._id },
    });

    return res.status(201).json({ message: "Podcast added successfully", podcast: newPodcast });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to add podcast" });
  }
});

//get all-podcasts:
router.get("/get-podcasts", async(req, res) =>{
    try {
        const podcasts = await Podcast.find()
        .populate("category")
        .sort({createdAt: -1});
        return res.status(200).json({data: podcasts});
    } catch (error) {
        return res.status(500).json({message:"Internal server error"});
    }
});

//get user-podcasts:
router.get("/get-user-podcasts",authMiddleware, async(req, res) =>{
    try {
        const { user } = req;
        const userid = user._id;
        const data = await User.findById(userid)
        .populate({
            path: "podcasts",
            populate: {path: "category"},
        })
        .select("-password");
        if(data && data.podcasts){
            data.podcasts.sort(
                (a, b) => new Date(b.createdAt)- new Date(a.createdAt)
            );
        }
        return res.status(200).json({data: data.podcasts});
    } catch (error) {
        return res.status(500).json({message:"Internal server error"});
    }
});

//get podcast by id:
router.get("/get-podcast/:id", async(req, res) =>{
    try {
        const { id } = req.params; 
        const podcasts = await Podcast.findById(id).populate("category");
    //      if (!podcasts) {
    //   return res.status(404).json({ message: "Podcast not found" });
    // }
        return res.status(200).json({data: podcasts});
    } catch (error) {
        return res.status(500).json({message:"Internal server error"});
    }
});

//get podcast by category:
// router.get("/category/:cat", async(req, res) =>{
//     try {
//         const { cat } = req.params; 
//         const categories = await Category.find({
//             //categoryName: cat
//             categoryName: { $regex: new RegExp(`^${cat}$`, 'i') }
//         }).populate({
//             path: "podcasts",
//             populate: {path: "category"},
//         });
//         let podcasts = [];
//         categories.forEach((category)=>{
//             podcasts = [...podcasts,...category.podcasts];
//         });
//         return res.status(200).json({data: podcasts});
//     } catch (error) {
//         console.error(error);
        
//         return res.status(500).json({message:"Internal server error"});
//     }
// });


// GET podcasts by category name
router.get("/category/:cat", async (req, res) => {
  try {
    const { cat } = req.params;

    // Find category by name (case-insensitive)
    const category = await Category.findOne({
      categoryName: { $regex: new RegExp(`^${cat}$`, 'i') },
    });

    if (!category) {
      return res.status(404).json({ data: [], message: "Category not found" });
    }

    // Fetch all podcasts linked to this category
    const podcasts = await Podcast.find({ category: category._id });

    return res.status(200).json({ data: podcasts });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


module.exports = router;