import Dashboard from "./Dashboard";
import MouseTracker from "./MouseTracker";
import User from "./user";
import Withauth from "./Withauth";
import withLoading from "./withloading";


function Home() {

    const UserWithLoading = withLoading(User); // HOC for enhancing User
    
    
    const UserwithAuthentication=Withauth(Dashboard);
    return ( 
        <>
            <h1>Home Component</h1>
            <UserWithLoading name="Sonam" loading={false} />

            <MouseTracker render={(x,y)=>(<h2>Mouse: {x}, {y}</h2>)} />
            {/* render props, passing function as props */}

            <h1>Authentication</h1>
            <UserwithAuthentication  isauthorized={true}/>
        </>
     );
}

export default Home;