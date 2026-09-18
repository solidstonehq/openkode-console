import Link from "next/link";
import ProfileLinks from "./ProfileLinks";

const AuthorBox = ({author}) => {

    return (
        <>
          <div className="author-bio p-30 mt-50 border-radius-10 bg-white wow fadeIn animated">
                <div className="author-image mb-30">
                    <a href={"/author/" + author.slug}>
                        <img
                            src={author.profileImage}
                            alt=""
                            className="avatar"
                        />
                    </a>
                </div>
                <div className="author-info">
                    <h4 className="font-weight-bold mb-20">
                        <span className="vcard author">
                            <span className="fn">
                                <a href={"/author/" + author.slug}>
                                    {author.name}
                                </a>
                            </span>
                        </span>
                    </h4>
                    <h5 className="text-muted">
                        About author
                    </h5>
                    <div className="author-description text-muted">
                        {author.description}
                    </div>
                    <ProfileLinks socialLinks={author.socialLinks} />
                </div>
            </div>
       </>
    );
};

export default AuthorBox;
