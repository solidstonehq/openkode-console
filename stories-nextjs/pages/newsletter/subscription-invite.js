import Layout from "../../components/layout/layout";
import Message from "../../components/common/Message";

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

    let title = 'Thank You'
    let message = 'A confirmation mail has been sent. Please check and click the link to confirm.'
    
    return {
        props: {
            status: true,
            title,
            message
        }
    }

}

export default NewsletterSubscribe;
