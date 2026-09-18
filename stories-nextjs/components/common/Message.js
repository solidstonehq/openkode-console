import Link from "next/link";

const Message = ({ title, message }) => {

    return (
        <>
            <div className="row pt-80">
                <div className="col-lg-2 col-md-4 d-lg-block d-none pr-50">
                    
                </div>
                <div className="col-lg-6 col-md-12 pl-50 text-md-center text-lg-left">
                    <h1 className="mb-30 font-weight-900 page-404">
                        {title}
                    </h1>
                    
                    <p className="">
                        
                        {message}

                        <br/> <br /> 
                        visit the{" "}
                        <Link href="/"><a>Homepage</a></Link> or{" "}
                        <Link href="/contact-us"><a>Contact us</a></Link>{" "}
                    </p>

                    <div className="form-group">
                        <button
                            type="submit"
                            className="button button-contactForm mt-30"
                        >
                            <Link href="/"><a className="text-white">
                                Home page
                            </a></Link>
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Message;