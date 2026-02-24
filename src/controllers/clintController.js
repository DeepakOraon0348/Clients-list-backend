import * as clintServices from "../services/clintServices.js";

export const getclint = async (req, res) => {
    try {

        console.log("API /api called");   // add this
        const clints = await clintServices.getclint();
        res.status(200).json(clints);
    } catch (error) {
        console.error("Error fetching clints:", error);
        res.status(400).json({ message: "api headling error" });
    }
};

export const deleteClint = async (req, res) => {
    try {
        const { id } = req.params;   // get id from URL

        const result = await clintServices.deleteClint(id);

        if (!result) {
            return res.status(404).json({ message: "Clint not found" });
        }

        res.status(200).json({ message: "Clint deleted successfully" });

    } catch (error) {
        console.error("Error deleting clint:", error);
        res.status(500).json({ message: "Delete operation failed" });
    }
};

//creation part
export const createClint = async (req, res) => {
    try {
        const { name, email, job, rate, isactive } = req.body;
        console.log("Type:", typeof isactive);
        

        const newClint = await clintServices.createClint({
            name,
            email,
            job,
            rate,
            isactive
        });

        res.status(201).json(newClint);

    } catch (error) {
        console.error("Error creating clint:", error);
        res.status(500).json({ message: "Create operation failed"});
    }
}
//update section
export const updateClient = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const updatedClient = await clintServices.updateClient(id, updatedData);

        if (!updatedClient) {
            return res.status(404).json({
                message: "Client not found"
            });
        }

        res.status(200).json({
            message: "Client updated successfully",
            client: updatedClient
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
};
//status
export const updateClintStatus = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { isactive } = req.body;

        const updated = await clintServices.updateStatus(id, isactive);

        res.json(updated);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Update failed" });
    }
};
// search engine
export const searchClints = async (req, res) => {
    try {
        const { query } = req.query;   // ?query=rahul

        const result = await clintServices.searchClints(query);

        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Search failed" });
    }
};

