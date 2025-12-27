import Message from "../models/message.model.js";
import User from "../models/user.model.js";
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, getIO } from "../lib/socket.js";


export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select( "-password" );

    return res.status(200).json({ success: true, filteredUsers });
  
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error , Unable to fetch users for sidebar",
        });
    }
};


export const getMessages = async (req, res) => {
    try {
        const myId = req.user._id;
        const { id:userToChatId } = req.params;

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId },
                { senderId: userToChatId, receiverId: myId },
            ],
        })

        return res.status(200).json({ success: true, messages });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error , Unable to fetch messages",
        });
    }
};


export const sendMessages = async (req, res) => {
    try {
        const { id: receiverId } = req.params;
        const { text, image } = req.body;
        const senderId = req.user._id;

        let imageUrl;
        if (image) {
            try {
                const uploadResponse = await cloudinary.uploader.upload(image, {
                    folder: "chatAPP",
                });
                imageUrl = uploadResponse.secure_url;
            } catch (cloudinaryError) {
                console.error("Cloudinary upload error:", cloudinaryError);
                return res.status(500).json({
                    success: false,
                    message: "Error uploading image",
                });
            }
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text: text || "",
            image: imageUrl,
        });

        try {
            await newMessage.save();
        } catch (dbError) {
            console.error("Database save error:", dbError);
            return res.status(500).json({
                success: false,
                message: "Error saving message to database",
            });
        }

        try {
            const receiverSocketId = getReceiverSocketId(receiverId);
            if (receiverSocketId) {
                const io = getIO();
                io.to(receiverSocketId).emit("newMessage", newMessage);
            }
        } catch (socketError) {
            console.error("Socket error:", socketError);
            // Don't return here, still send response to client
        }

        return res.status(201).json({ success: true, newMessage });
    } catch (error) {
        console.error("Send message error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error, Unable to send message",
        });
    }
};

export const deleteMessage = async (req, res) => {
    try {
        const { id: messageId } = req.params;
        const userId = req.user._id;

        // Find the message
        const message = await Message.findById(messageId);
        
        if (!message) {
            return res.status(404).json({
                success: false,
                message: "Message not found",
            });
        }

        // Check if the user is the sender of the message
        if (message.senderId.toString() !== userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own messages",
            });
        }

        // Delete the message
        await Message.findByIdAndDelete(messageId);

        // Emit socket event to notify both users
        try {
            const receiverSocketId = getReceiverSocketId(message.receiverId.toString());
            const senderSocketId = getReceiverSocketId(message.senderId.toString());
            const io = getIO();
            
            if (receiverSocketId) {
                io.to(receiverSocketId).emit("messageDeleted", messageId);
            }
            if (senderSocketId) {
                io.to(senderSocketId).emit("messageDeleted", messageId);
            }
        } catch (socketError) {
            console.error("Socket error:", socketError);
        }

        return res.status(200).json({ 
            success: true, 
            message: "Message deleted successfully",
            messageId 
        });
    } catch (error) {
        console.error("Delete message error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error, Unable to delete message",
        });
    }
};

