import "./Item.css"
const Item = (props) => {
    return (
        <div className="item">
            <div className="item-img">
                <img src={props.image} alt="" />
            </div>
            <p> {props.name} </p>
            <div className="item-price">
                <p className="new_price"> {props.new_price} </p>
                <p className="old_price"> {props.old_price} </p>
            </div>
        </div>
    )
}

export default Item
