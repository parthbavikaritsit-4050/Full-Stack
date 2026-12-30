
function Withauth<P>(Component: React.ComponentType<P>) {

    return function Authenticatedcomponant(props: P & {isauthorized: boolean}) {

        if (props.isauthorized) {

            return <Component {...props}  />

          
            
        }
        
    };
}

export default Withauth;