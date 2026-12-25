import Link from "next/link";
import HeaderNew from "./../components/layout/headerNew";
import Footer from "./../components/layout/footer";

function Custom404() {
    return (
        <>
            <HeaderNew />
            <main className="bg-grey pt-80 pb-50">
                <div className="container">
                    <div className="row justify-content-center pt-80">
                        <div className="col-lg-6 col-md-10 text-center">
                            <h1 className="mb-30 font-weight-900 page-404">
                                Page Not Found
                            </h1>
                            <p>
                                The link you clicked may be broken or the page may have been removed.
                            </p>
                            <div className="form-group">
                                <Link href="/admin">
                                    <a className="button button-contactForm mt-30 text-white">
                                        Back to admin
                                    </a>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
export default Custom404;
