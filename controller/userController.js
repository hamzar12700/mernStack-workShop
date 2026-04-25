import foodItem from "../models/userModels.js";
import uploadFile from "../utils/uploadFile.js";

export async function insertData(req, res) {
    const { title, price, category, description } = req.body
    try {
        if (!req.file) {
            return res.status(400).send({ msg: "No image uploaded" });
        }
        const result = await uploadFile(req.file)
        console.log(result);

        const users = await foodItem.create({
            title, price, category, description, url: result?.secure_url
        })

        return res.send({
            msg: "data inserted successfully",
            data: users
        })
    } catch (error) {
        console.log(error.message);
        return res.send({
            msg: error.message
        })
    }
}



export async function showData(req, res) {
    try {

        let allData = await foodItem.find({});

        res.status(200).json(allData);
    } catch (error) {
        console.log(error.message);

        res.status(500).json({ message: "Server Error", error: error.message });
    }
}

export async function getSingleData(req, res) {
    const { id } = req.params
    try {
        let findSingleUser = await foodItem.findById(id)

        return res.send({
            data: findSingleUser
        })
    } catch (error) {
        console.log(error.message);

    }
}


export async function deleteData(req, res) {
    const { id } = req.params
    try {
        let findSingleUser = await foodItem.findByIdAndDelete(id)

        return res.send({
            msg: "deleted data",
            data: findSingleUser
        })
    } catch (error) {
        console.log(error.message);

    }
}



export async function updateData(req, res) {
    const { title, price, category, description } = req.body;
    const { id } = req.params;

    try {
        const updatedFields = { title, price, category, description };

        if (req.file) {
            const result = await uploadFile(req.file);
            updatedFields.url = result?.secure_url;
        }

        const updatedData = await foodItem.findByIdAndUpdate(
            id,
            updatedFields,
            { new: true, runValidators: true }
        );

        if (!updatedData) {
            return res.status(404).send({ msg: "Item not found" });
        }

        return res.send({
            msg: "updated data",
            data: updatedData
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).send({
            msg: "Something went wrong",
            error: error.message
        });
    }
}