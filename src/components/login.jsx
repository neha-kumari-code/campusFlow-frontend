import { useEffect, useRef } from "react"


const googleLogin=()=>{
    useEffect(()=>{
        const btnRef=useRef(null);

        const googleInitialise=()=>{
            if(!window.google || !btnRef.current){
                return;
            }
            // call the initiallize fn 
            window.google.accounts.id.initialize({
                client_id:import.meta.env.GOOGLE_CLIENT_ID,
                callback: handleGoogleRes()
            })

            window.google.accounts.id.renderBotton(btnRef,{
                theme:"outline",
                size:'large',
                text:"continue with",
                width:300
            })
        }

        const handleGoogleRes=(response)=>{
            loginWithGoogle(response.credentials)
        }

        const loginWithGoogle=async(credentials)=>{
            try {
                const {data}= await axios.post("http://localhost:8000/v1/api/user/auth",{googleId:credentials},{withCredentials:true})
                if(data.success){
                    
                }else{

                }
            } catch (error) {
                console.log(`error while google login ${error?.response?.data?.message || error.message}`)
            }
        }

        const interval=setInterval(()=>{
            if(window.google){
                clearInterval(interval)
                googleInitialise()
            }
        },100)
        
        // when this component removes from the screen then call the return fn
        return ()=>clearInterval(interval)
    },[])
    return <div ref={btnRef}>

    </div>
}