import { useState, useEffect, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});
export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const getMe = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/v1/api/user/get-me");
      setUser(res.data.user);
      setProfile(res.data.profile ?? null);
      return {
        success: true,
        user: res.data.user,
        profile: res.data.profile ?? null,
      };
    } catch (error) {
      setUser(null);
      setProfile(null);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);
  const login = useCallback(
    async (googleIdToken) => {
      const toastId = toast.loading("signing in...");
      try {
        setLoading(true);
        const res = await api.post("/v1/api/user/auth", { googleIdToken });
        if (!res.data.success) {
          toast.error(res.data.message, { id: toastId });
          return false;
        }

        const authResult = await getMe();

        if (!authResult.success) {
          toast.error("Unable to fetch user profile", { id: toastId });
          return false;
        }

        const role = authResult.user.role;
        const isProfileComplete = Boolean(authResult.profile);

        toast.success("Login successful!", { id: toastId });

        if (role === "student" && !isProfileComplete)
          navigate("/student/complete-profile");
        else if (role === "student") navigate("/student/dashboard");
        else if (role === "staff") navigate("/staff/dashboard");
        else if (role === "admin") navigate("/admin/dashboard");
        else if (role === "worker") navigate("/worker/dashboard");
        return true;
      } catch (error) {
        console.log(`error while login ${error}`);
        toast.error(error.response?.data?.message || "Login failed", {
          id: toastId,
        });
        return false;
      } finally {
        setLoading(false);
      }
    },
    [getMe, navigate],
  );
  const logout = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/v1/api/user/logout");
      toast.success(data.message);
      navigate("/login");
      setUser(null);
      return true;
    } catch (error) {
      console.log(`error while logout ${error}`);
      toast.error(error?.response?.data?.message || "Logout failed");
      return false;
    } finally {
      setLoading(false);
      setProfile(null);
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      await getMe();
    };

    initializeAuth();
  }, [getMe]);
  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, login, logout, profile }}
    >
      {children}
    </AuthContext.Provider>
  );
};
