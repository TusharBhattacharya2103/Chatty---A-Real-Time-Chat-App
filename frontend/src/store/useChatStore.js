import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "./useAuthStore";
import io from "socket.io-client";


const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'https://chatty-backend-12q9.onrender.com';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'https://chatty-backend-12q9.onrender.com';
export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  socket: null,

  connect: () => {
    const newSocket = io(SOCKET_URL, {
      query: {
        userId: useAuthStore.getState().authUser?._id,
      },
    });

    newSocket.on("getOnlineUsers", (onlineUsers) => {
      useAuthStore.getState().setOnlineUsers(onlineUsers);
    });

    set({ socket: newSocket });
  },

  disconnect: () => {
    const { socket } = get();
    if (socket) {
      socket.disconnect();
      set({ socket: null });
    }
  },

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      // backend route is /api/messages/user (singular)
      const res = await axiosInstance.get("/messages/user");
      // backend returns { success: true, filteredUsers } or an array directly
      const users = res.data?.filteredUsers || res.data;
      set({ users });
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error.message ||
        "Unable to fetch users";
      toast.error(msg);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data.messages });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isMessagesLoading: false });
    }
  },
  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const res = await axiosInstance.post(
        `/messages/send/${selectedUser._id}`,
        messageData
      );
      set({ messages: [...messages, res.data.newMessage] });
    } catch (error) {
      console.error("Failed to send message:", error);
      const errorMessage = error?.response?.data?.message || error?.message || "Failed to send message. Please try again.";
      toast.error(errorMessage);
      throw error; // Re-throw to allow caller to handle it
    }
  },

  deleteMessage: async (messageId) => {
    try {
      await axiosInstance.delete(`/messages/${messageId}`);
      set((state) => ({
        messages: state.messages.filter((msg) => msg._id !== messageId),
      }));
      toast.success("Message deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete message");
    }
  },

  subscribeToMessages: () => {
    const { selectedUser, socket } = get();
    if (!selectedUser || !socket) return;

    // Remove any existing listeners to prevent duplicates
    socket.off("newMessage");
    socket.off("messageDeleted");

    socket.on("newMessage", (newMessage) => {
      const isMessageFromCurrentChat = 
        newMessage.senderId === selectedUser._id || 
        newMessage.receiverId === selectedUser._id;
        
      if (!isMessageFromCurrentChat) return;

      set((state) => ({
        messages: [...state.messages, newMessage],
      }));
    });

    socket.on("messageDeleted", (messageId) => {
      set((state) => ({
        messages: state.messages.filter((msg) => msg._id !== messageId),
      }));
    });
  },

  unsubscribeFromMessages: () => {
    const { socket } = get();
    if (!socket) return;
    socket.off("newMessage");
    socket.off("messageDeleted");
  },

  setSelectedUser: (selectedUser) => set({ selectedUser }),
}));
