import Layout from "../../components/layout/layout";
import Message from "../../components/common/Message";
import { subscribe } from "../../services/client";

function NewsletterSubscribe({status, title, message}) {
    return (
        <>
            <Layout>
                <main className="bg-grey pt-20 pb-50">
                    <div className="container">
                        <Message title={title} message={message} />
                    </div>
                </main>
            </Layout>
        </>
    );
}

export async function getServerSideProps({ params, query}) {

    let token = query.token;

    await subscribe(token);

    let title = 'Thank You'
    let message = 'We thank you for subscribing to our newsletter.'
    
    return {
        props: {
            status: true,
            title,
            message
        }
    }

}

export default NewsletterSubscribe;
