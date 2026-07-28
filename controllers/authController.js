const users=[]

export const authController = async (req, res) => {
    try {
        console.log(req.body);

        const user=req.body;
        users.push(user);

        res.status(200).json({
            message: "User Registered",
            data: req.body
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


export const userController = async (req, res) => {
    try {
       

        res.status(200).json({
            message: "got users",
            users:users
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};