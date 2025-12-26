import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    connectCode: {
        type: String,
        required: true,
        unique: true,
        index: true,
        lowercase: true
    },
    fullName: {
        type: String,
        required: true,
        trim: true,
        minLength: [3, "Full name must be at least 3 characters long"],
        maxLength: [100, "Full name must be at most 100 characters long"]
    },
    username: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        minLength: [3, "Username must be at least 3 characters long"],
        maxLength: [30, "Username must be at most 30 characters long"]
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        index: true,
        lowercase: true,
        validate: {
            validator: function (v) {
                return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v);
            },
            message: props => `${props.value} is not a valid email address!`
        }
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minLength: [6, "Password must be at least 6 characters long"],
        maxLength: [100, "Password must be at most 100 characters long"]
    },
    status: {
        type: String,
        default: "offline"
    },
    lastActive: {
        type: Date,
        default: Date.now
    },
    lastSeen: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("User", userSchema);  