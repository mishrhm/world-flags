
import { useState } from "react";
import { FaEyeSlash, FaFacebook, FaGoogle, FaLinkedin, FaTwitter } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";



export default function SignInPage() {
    return (
        <div className="flex justify-center items-center space-x-2">
            <SignInForm />
            <div className="hidden md:block"><LogInImage /></div>
        </div>
    );
}

function SignInForm() {
    const navigate = useNavigate();

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [keepSignedIn, setKeepSignedIn] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    function signInWithCreds(e: React.SubmitEvent) {
        e.preventDefault();
        setErrorMessage("");
        const hasUpperCase = /[A-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasSymbol = /[^A-Za-z0-9]/.test(password)
        if (!userName) {
            setErrorMessage("Username or email is required to sign you in!");
            return;
        }
        if (!password) {
            setErrorMessage("Please enter your password!");
            return;
        }
        if (!hasNumber) {
            setErrorMessage("Password should contain a number!");
            return;
        }
        if (!hasLowerCase) {
            setErrorMessage("Password should contain a lower case letter.");
            return;
        }
        if (!hasUpperCase) {
            setErrorMessage("Password should contain an upper case letter.");
            return;
        }
        if (!hasSymbol) {
            setErrorMessage("Password should contain a special character!");
            return;
        } else {
            navigate('/home');
        }
    }

    return <div className="h-screen flex justify-center items-center mx-10">
        <div>
            <h2>Sign In</h2>
            <div>
                <span>New User? </span>
                <span className="text-[#587FFF]">Create an account</span>
            </div>
            <div className="pt-4">
                <form className="flex flex-col" onSubmit={signInWithCreds}>
                    <input className="cred-input-field"
                        onChange={(e) => setUserName(e.target.value)}
                        type="text" name="Username" placeholder="Username or Email" value={userName} />
                    <div className="flex w-full relative justify-center items-center">
                        <input className="cred-input-field w-full"
                            onChange={(e) => setPassword(e.target.value)}
                            type={showPassword ? "text" : "password"}
                            name="Password" placeholder="Password" value={password} />
                        <button type="button" className="absolute right-3 cursor-pointer"
                            onClick={() => setShowPassword(!showPassword)}
                        ><FaEyeSlash className="text-2xl"></FaEyeSlash></button>
                    </div>
                    <div className="flex items-center space-x-3">
                        <input
                            type="checkbox"
                            checked={keepSignedIn}
                            onChange={(e) => setKeepSignedIn(e.target.checked)}
                            className="w-8 h-8 outline-2 rounded-none my-4 pr-2 accent-primary" />
                        <span className="font-semibold">Keep me signed in</span>
                    </div>
                    <div>
                        {errorMessage && (
                            <div className="bg-red-200 p-4 my-2 text-red-800 font-semibold
                             self-start animate-[fadeIn_1s_ease-out]">
                                <p>{errorMessage}</p>
                            </div>
                        )}
                    </div>
                    <div className="my-4">
                        <button
                            type="submit"
                            className="bg-primary text-white w-100 p-2 font-semibold cursor-pointer transition-all duration-100 hover:brightness-110 active:scale-98 focus:outline-2  focus:outline-primary"
                        >
                            Sign in
                        </button>
                    </div>
                </form>
                <OAuthButtons />
            </div>
        </div>
    </div>;
}

function LogInImage() {
    return <div>
        <img src="/login_image.png" alt="login_image_placeholder" />
    </div>
}


function OAuthButtons() {
    return (
        <div>

            <div className="flex justify-center items-center my-2">
                <hr className="flex-1" />
                <p className="px-4 text-sm font-semibold">Or Sign in with</p>
                <hr className="flex-1" />
            </div>
            <div className="flex justify-evenly my-4">
                <div className="sign-in-icons">
                    <FaGoogle size={32}></FaGoogle>

                </div>
                <div className="sign-in-icons">
                    <FaFacebook size={32}></FaFacebook>

                </div>
                <div className="sign-in-icons">
                    <FaLinkedin size={32}></FaLinkedin>

                </div>
                <div className="sign-in-icons">

                    <FaTwitter size={32}></FaTwitter>
                </div>
            </div>
        </div>
    )
}