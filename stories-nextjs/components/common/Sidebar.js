
import AdBanner from "./AdBanner";
import Newsletter from "./Newsletter";

const Sidebar = ({showAdSlot1 = true, showNewsletter = true, showAdSlot2 = true}) => {
   
    return (
        <>
            {showAdSlot1 && 
                <div className="mt-60">
                    <AdBanner id={"square"} />
                </div>
            }

            {showNewsletter &&
                <div className="mt-50">
                    <Newsletter />
                </div>
            }

            {showAdSlot2 && 
                <div className="mt-50">
                    <AdBanner id={"sidebar"} />
                </div>
            }
        </>
    )
}

export default Sidebar;