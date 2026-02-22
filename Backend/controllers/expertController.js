
import Expert from "../models/Expert.js";

/* GET all experts */
export const getExperts = async (req, res) => {
  try {
    const { search, category } = req.query;
    let filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    const experts = await Expert.find(filter);
    res.status(200).json(experts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/* GET single expert by id */
export const getExpertById = async (req, res) => {
  const { id } = req.params;
  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ message: "Invalid expert id" });
  }

  try {
    const expert = await Expert.findById(id);
    if (!expert) return res.status(404).json({ message: "Expert not found" });
    res.status(200).json(expert);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};