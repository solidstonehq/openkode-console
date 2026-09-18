import Link from "next/link";
import HeaderNew from "./../components/layout/headerNew";
import Footer from "./../components/layout/footer";
import { useRouter } from 'next/router';
import {  login } from "../services/admin";
import Notify from "../components/notification/notify";

function Login() {
    const router = useRouter();

    const onSubmit = async(e) => {
        
        e.preventDefault();
        
        try {
            await login(e.target.elements.email.value,  e.target.elements.password.value)

            router.push('/admin')
        } 
        catch (error) {
            Notify(error.message, null, 6000, 'red', false)
            return
        }
        
    };

    return (
        <>
            <HeaderNew />
                <main className="bg-grey pt-80 pb-50">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-xl-6 col-md-10">
                                <div className="login_wrap widget-taber-content p-30 bg-white border-radius-10">
                                    <div className="padding_eight_all bg-white">
                                        <div className="heading_s1 text-center">
                                            <h3 className="mb-30 font-weight-900">
                                                Login
                                            </h3>
                                        </div>
                                        <form onSubmit={(e) => onSubmit(e)}>
                                            <div className="form-group">
                                                <input
                                                    type="text"
                                                    required=""
                                                    className="form-control"
                                                    name="email"
                                                    placeholder="Your Email"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <input
                                                    className="form-control"
                                                    required=""
                                                    type="password"
                                                    name="password"
                                                    placeholder="Password"
                                                />
                                            </div>
                                            <div className="login_footer form-group">
                                                <div className="chek-form">
                                                    <div className="custome-checkbox">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            name="checkbox"
                                                            id="exampleCheckbox1"
                                                            value=""
                                                        />
                                                        <label
                                                            className="form-check-label"
                                                            htmlFor="exampleCheckbox1"
                                                        >
                                                            <span>
                                                                Remember me
                                                            </span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <a className="text-muted" href="#">
                                                    Forgot password?
                                                </a>
                                            </div>
                                            <div className="form-group">
                                                <button
                                                    type="submit"
                                                    className="button button-contactForm btn-block"
                                                >
                                                    Log in
                                                </button>
                                            </div>
                                        </form>
                                        <div className="divider-text-center mt-15 mb-15">
                                            <span> or</span>
                                        </div>
                                        <ul className="btn-login list_none text-center mb-15">
                                            <li>
                                                <a
                                                    href="#"
                                                    className="btn btn-facebook"
                                                >
                                                    <i className="elegant-icon social_facebook  mr-5"></i>
                                                    Facebook
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    href="#"
                                                    className="btn btn-google"
                                                >
                                                    <i className="elegant-icon social_googleplus mr-5"></i>
                                                    Google
                                                </a>
                                            </li>
                                        </ul>
                                        <div className="text-muted text-center">
                                            Don't Have an Account?{" "}
                                            <Link href="/page-register">
                                                <a>
                                                    Sign up now
                                                </a>
                                            </Link>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            <Footer />
        </>
    );
}
export default Login;
