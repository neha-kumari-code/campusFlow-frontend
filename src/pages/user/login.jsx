import { useEffect, useRef } from "react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.js";
export const GoogleLogin = () => {
  const { login } = useContext(AuthContext);
  const btnRef = useRef(null);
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
      const googleIdToken = response.credential;
      login(googleIdToken);
    };

    const interval = setInterval(() => {
      if (window.google) {
        clearInterval(interval);
        googleInitialise();
      }
    }, 100);

    // when this component removes from the screen then call the return fn
    return () => clearInterval(interval);
  }, [login]);

  return <div ref={btnRef}></div>;
};
