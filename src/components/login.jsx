import { useEffect, useRef, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const GoogleLogin = () => {
  const [user, setUser] = useState(null);
  const btnRef = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    const googleInitialise = () => {
      if (!window.google || !btnRef.current) {
        return;
      }
      // call the initiallize fn
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleGoogleRes,
      });

      window.google.accounts.id.renderButton(btnRef.current, {
        theme: "outline",
        size: "large",
        text: "continue with",
        width: 300,
      });
    };

    const handleGoogleRes = (response) => {
      loginWithGoogle(response.credential);
    };

    const loginWithGoogle = async (credentials) => {
      const toastId = toast.loading("signing in...");
      try {
        const res = await axios.post(
          "http://localhost:8000/v1/api/user/auth",
          { googleIdToken: credentials },
          { withCredentials: true },
        );
        if (res.status == 200 && res.data.success) {
          const loggedInUser = res.data.user;
          setUser(loggedInUser);
          toast.success("Login successful!", { id: toastId });
          if (loggedInUser.role === "student") {
            navigate("/student/dashboard");
          } else if (loggedInUser.role === "staff") {
            navigate("/staff/dashboard");
          } else if (loggedInUser.role === "admin") {
            navigate("/admin/dashboard");
          } else if (loggedInUser.role === "worker") {
            navigate("/worker/dashboard");
          }
        } else {
          toast.error(res.data.message, { id: toastId });
        }
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            "Something went wrong during Google login",
        );
      }
    };

    const interval = setInterval(() => {
      if (window.google) {
        clearInterval(interval);
        googleInitialise();
      }
    }, 100);

    // when this component removes from the screen then call the return fn
    return () => clearInterval(interval);
  }, [navigate]);

  return <div ref={btnRef}></div>;
};
