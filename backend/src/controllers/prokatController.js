import Prokat from "../models/Prokat.js";
import fileService from "../services/fileService.js";

export default new (class ProkatController {
  async CreateProkat(req, res) {
    try {
      const { name, brand, pricePerDay, status, categoryId, userId } = req.body;

      if (!categoryId) {
        return res.status(400).json({ message: "Укажите ID категории" });
      }

      let images = [];

      if (req.files && req.files.images) {
        const file = req.files.images;
        const filePath = await fileService.saveFile(file);
        images.push(`/${filePath.replace(/\\/g, "/").replace(/^\.\//, "")}`);
      }

      const newProkat = await Prokat.create({
        name,
        brand,
        pricePerDay,
        images,
        status,
        categoryId,
        userId,
      });

      return res.status(201).json(newProkat);
    } catch (err) {
      console.log("Ошибка при добавлении проката: " + err);
      return res.status(500).json({ message: "Ошибка сервера", error: err.message });
    }
  }

  async GetProkats(req, res) {
    try {
      const { status, brand, categoryId, userId, minPrice, maxPrice, search } = req.query;

      const filter = {};

      if (status) filter.status = status;
      if (brand) filter.brand = brand;
      if (categoryId) filter.categoryId = categoryId;
      if (userId) filter.userId = userId;

      if (minPrice || maxPrice) {
        filter.pricePerDay = {};
        if (minPrice) filter.pricePerDay.$gte = Number(minPrice);
        if (maxPrice) filter.pricePerDay.$lte = Number(maxPrice);
      }

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { brand: { $regex: search, $options: "i" } },
        ];
      }

      const prokats = await Prokat.find(filter);
      return res.status(200).json(prokats);
    } catch (err) {
      console.log("Ошибка при получении прокатов: " + err);
      return res.status(500).json({ message: "Ошибка сервера", error: err.message });
    }
  }

  async GetProkat(req, res) {
    try {
      const { id } = req.params;
      const prokat = await Prokat.findById(id);
      if (!prokat) return res.status(404).json({ message: "Прокат не найден" });
      return res.status(200).json(prokat);
    } catch (err) {
      console.log("Ошибка при получении проката: " + err);
      return res.status(500).json({ message: "Ошибка сервера", error: err.message });
    }
  }

  async DeleteProkat(req, res) {
    try {
      const { id } = req.params;
      const prokat = await Prokat.findByIdAndDelete(id);
      if (!prokat) return res.status(404).json({ message: "Прокат не найден" });
      return res.status(200).json(prokat);
    } catch (err) {
      console.log("Ошибка при удалении проката: " + err);
      return res.status(500).json({ message: "Ошибка сервера", error: err.message });
    }
  }

  async UpdateProkat(req, res) {
    try {
      const { id } = req.params;
      const { name, brand, pricePerDay, images, status, categoryId, userId } = req.body;

      const prokat = await Prokat.findByIdAndUpdate(
        id,
        { name, brand, pricePerDay, images, status, categoryId, userId },
        { new: true }
      );

      if (!prokat) {
        return res.status(404).json({ message: "Такой прокат не найден" });
      }
      return res.json(prokat);
    } catch (err) {
      console.log("Ошибка при обновлении проката: " + err);
      return res.status(500).json({ message: "Ошибка сервера", error: err.message });
    }
  }
})();