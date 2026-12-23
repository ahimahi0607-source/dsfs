import Category from "../models/Category.js";

class CategoryController {
  async CreateCategory(req, res) {
    try {
      const { name, slug } = req.body;
      if (!name) {
        res.status(400).json({ message: "Название категории обязательно" });
      }

      const existing = await Category.findOne({ name });

      if (existing) {
        return res
          .status(400)
          .json({ message: "Такая категория уже существует" });
      }

      const category = await Category.create({ name ,slug });

      res.status(201).json(category);
    } catch (err) {
      res
        .status(500)
        .json({ message: "Ошибка при создании категории: " + err });
    }
  }

 async GetAll(req, res) {
     try {
       const categories = await Category.find();
       res.status(200).json(categories);
     } catch (err) {
       res.status(404).json("Ошибка при получении обьявлений: " + err);
     }
   }
  async Update(req, res) {
    try {
      const { id } = req.params;
      const { name, slug } = req.body;
      const updateCategory = await Category.findByIdAndUpdate(
        id,
        {
          name,
          id,
          slug,
        },
        { new: true }
      );
      if (!updateCategory) {
        res.status(404).json("Таких обьявлений не существует!");
      }
      res.status(200).json(updateCategory);
    } catch (err) {
      res.status(500).json("Ошибка при обновлении: " + err);
    }
  }
  async Delete(req, res) {
      try {
        const { id } = req.params;
        const category = await Category.findByIdAndDelete(id);
        if (!category) {
          res.status(404).json("Таких обьявлений не существует!");
        }
        res.status(200).json("Обьявление успешно удален!");
      } catch (err) {
        res.status(500).json("Ошибка при выполнении запроса: " + err);
      }
    }
}

export default new CategoryController();
