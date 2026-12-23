import all_product from "../components/Assets/all_product"
import dropdown_icon from "../components/Assets/dropdown_icon.png"
import Item from "../components/Item/Item";
import "./CSS/ShopCategory.css"

const ShopCategory = (props) => {
    return (
        <div className="shop-category">
            <span className="banner">
                <img src={props.banner} alt="" />
            </span>
            <div className="sort">
                <p><span>Showing 1-12</span> out of 36 Products</p>
                <div className="sort-icon">
                    <p> Sort by <img src={dropdown_icon} alt="" /> </p>
                </div>
            </div>
            <div className="products">
                {all_product.map((item, i) => {
                    if (props.category === item.category) {
                        return (
                            <Item key={i}
                                id={item.id}
                                name={item.name}
                                image={item.image}
                                new_price={item.new_price}
                                old_price={item.old_price} />
                        )
                    }
                    else null;
                })}

            </div>
            <div className="show-more-btn">
                Show More
            </div>
        </div>
    )
}

export default ShopCategory
