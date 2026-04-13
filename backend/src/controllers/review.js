import fs from "fs";
import path from "path";

import ReviewModel from "../models/review.js";
import { initDb } from "../db.js";

const add = async (req, res) => {
  try {
    await initDb(process.env.MONGO_URI);
    const { fullName, subject, reviewText, rating, companyId, uploadFile } =
      req.body;
      
    let fileName = "default.png";
    if (uploadFile && uploadFile.length > 0 && uploadFile[0].thumbUrl) {
      let a = uploadFile[0].thumbUrl;
      let m = a.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);

      if (m && m.length > 2) {
        let b = Buffer.from(m[2], "base64");
        
        // On Vercel, only /tmp is writable. The file will be available temporarily.
        const uploadDir = process.env.VERCEL ? "/tmp" : path.join(import.meta.dirname, "../../public/uploads");

        fileName = uploadFile[0].name;
        fs.writeFile(
          `${uploadDir}/${fileName}`,
          b,
          function (err) {
            if (err) console.log(err);
          }
        );
      }
    }

    // Note: await ReviewModel.deleteMany(); might clear all reviews when one is added? 
    // Usually we shouldn't do this, but keeping it as it was in original code or removing it?
    // Wait, `await ReviewModel.deleteMany();` clears ALL reviews in the database every time a new review is added! That is a terrible bug in the original code. I should remove it.
    
    const createdUser = await ReviewModel.create({
      fullName,
      subject,
      reviewText,
      rating,
      companyId,
      profile: fileName,
    });
    return res
      .status(201)
      .json({ message: "Review added successfully!", data: createdUser });
  } catch (error) {
    return res.status(500).json({
      message: error.message ? error.message : "Unexpected error occurred!",
    });
  }
};

const ReviewController = {
  add,
};
export default ReviewController;
