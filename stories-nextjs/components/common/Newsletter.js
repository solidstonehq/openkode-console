
import { sendSubscriptionRequest } from "../../services/client";
import { useState } from "react";

const Newsletter = () => {

    const [emailId, setEmailId] = useState('');

    const createSubscriber = async () => {

        await sendSubscriptionRequest(emailId);

        window.location = '/newsletter/subscription-invite';
    }

    return (
       <>
            <div
                className="sidebar-widget widget_newsletter mb-30"
                data-wow-delay="0.3s"
            >
                <div className="widget-header-2 position-relative mb-30">
                    <h5 className="mt-5 mb-30">Newsletter</h5>
                </div>
                <div className="newsletter">
                    <p className="font-medium">
                        Subscribe to our newsletter and get our
                        newest updates right on your inbox.
                    </p>
                    <form className="input-group form-subcriber mt-30 d-flex">
                        <input
                            value={emailId}
                            onChange={(event) => setEmailId(event.currentTarget.value)}
                            type="email"
                            className="form-control bg-white font-small"
                            placeholder="Enter your email"
                        />
                        <button
                            className="btn bg-primary text-white"
                            type="button"
                            onClick = {() => createSubscriber()}
                        >
                            Subscribe
                        </button>
                        
                    </form>
                </div>
            </div>
       </>
    );
};

export default Newsletter;
