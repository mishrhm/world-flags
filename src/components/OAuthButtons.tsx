import { FaFacebook, FaGoogle, FaLinkedin, FaTwitter } from "react-icons/fa6";

export default function OAuthButtons() {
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