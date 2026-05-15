const Recruitment = require("../models/Recruitment");


exports.createRecruitment = async (req, res) => {
  try {
   
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized, no user found" });
    }

    
    if (req.user.role !== "lead") {
      return res.status(403).json({
        message: "Access denied. Only club leads can create recruitment."
      });
    }

  
    const recruitment = await Recruitment.create({
      clubName: req.body.clubName,
      recruitmentLink: req.body.recruitmentLink,
      deadline: req.body.deadline,
      eligibility: req.body.eligibility,
      contact: req.body.contact,

      createdBy: req.user._id, 
    });

    res.status(201).json(recruitment);

  } catch (error) {
    console.log("Create Recruitment Error:", error);
    res.status(500).json({ message: "Server error while creating recruitment" });
  }
};


exports.getRecruitments = async (req, res) => {
  try {
    const data = await Recruitment.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    console.log("Get Recruitment Error:", error);
    res.status(500).json({ message: "Server error while fetching recruitments" });
  }
};