import "./styles.css";


const PageHeader=(props)=>{

    const {headerText,icon}=props;
    return(
        <div className="wrapper">
            <span className="wrapper_icon">{icon}</span>
            <h1>{headerText}</h1>
        </div>
    )
}
export default PageHeader;