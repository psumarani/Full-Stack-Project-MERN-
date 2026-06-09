import Menu from '../models/Menu.js';

export const addMenu = async (req, res, next) => {
    try {
        const present = await Menu.findOne({ itemName: req.body.itemName });
        if (present) return res.status(409).json({ success: false, message: 'Menu already present with same name' });
        const newMenu = new Menu(req.body);
        const created = await newMenu.save();
        return res.status(201).json({ success: true, data: created });
    } catch (err) {
        return next(err);
    }
};

export const updateMenu = async (req, res, next) => {
    try {
        const updated = await Menu.findOneAndUpdate({ itemName: req.body.itemName }, req.body, { returnDocument: 'after' });
        if (updated) return res.json({ success: true, data: updated });
        return res.status(404).json({ success: false, message: 'Menu not found' });
    } catch (err) {
        return next(err);
    }
};

export const deleteMenu = async (req, res, next) => {
    try {
        const deleted = await Menu.findOneAndDelete({ itemName: req.body.itemName });
        if (deleted) return res.json({ success: true, message: 'Menu deleted successfully' });
        return res.status(404).json({ success: false, message: 'Menu not found' });
    } catch (err) {
        return next(err);
    }
};
