import {Commet} from "react-loading-indicators"

const Loading = () => {
    return (
        <div className="flex flex-col items-center animate-fade-in pt-16">
        
         <Commet color={["#32cd32", "#327fcd", "#cd32cd", "#cd8032"]} /> {/*//this is use for loading from react-loading-indicators website */}
        
        </div>
    );
};

export default Loading;