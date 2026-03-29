function Card({icon, title, description}) {
    return (
        <div>
            <i className={icon}></i>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    )
}

export default Card;