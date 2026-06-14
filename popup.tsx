
import {ConvexProvider, ConvexReactClient} from "convex/react"
import Test from "~Test";

function IndexPopup() {
    const address = "https://unique-grasshopper-178.eu-west-1.convex.cloud"
    const convex = new ConvexReactClient(address);

    return (
        <ConvexProvider client={convex}>
            <Test></Test>
        </ConvexProvider>
    )

}


export default IndexPopup
