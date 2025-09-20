import PropsChild from "./PropsChild";
import Data from "../data.json";

function PropsPage() {
    const user1 = { name: "Tanjila", email: "tanjila@com", round: 65 }
    // const user2 = { name: "Aurpa", email:"aurpa@com", round:64 }

    return (
        <>
            <div className="container">
                <h1>PropsPage</h1>
                <div className="row g-3">
                    <div className="col-auto">
                        <PropsChild {...user1} />
                    </div>

                </div>
            </div>

            <h1>LOOP</h1>
            <div className="container">
                <div  className="row g-3">
                    {
                        Data.map
                        ((item) =>
                            <div key={item.id} className="col-lg-auto">
                                <PropsChild {...item} />

                            </div>
                        )
                    }
                </div>

            </div>
        </>
    )
}

export default PropsPage