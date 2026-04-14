import './home.css'
import { Icon } from '@iconify/react'
const pins = [
    {
        id: 1,
        image: 'https://i.pinimg.com/236x/ed/71/62/ed7162a95ab2c08dc6e6f7815fdd371f.jpg',
        title: 'Pin 1'
    },
    {
        id: 2,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoIHN4DLJH4a1gmPzxte51sfF-btgGmuWo8w&s',
        title: 'Pin 2'
    },
    {
        id: 3,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnH9pqkTjIPQH9kW5vfpozZevL2nSf8LXlEg&s',
        title: 'Pin 3'
    },
    {
        id: 4,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXIMmur0eiOkoeqcCgfSbuSGGI71igxCiXkg&s',
        title: 'Pin 4'
    },{
        id: 5,
        image: 'https://i.pinimg.com/736x/13/0b/32/130b322657873dbee66b3f71e6e0e4e6.jpg',
        title: 'Pin 5'
    },
    {
        id: 6,
        image: 'https://i.pinimg.com/236x/ed/71/62/ed7162a95ab2c08dc6e6f7815fdd371f.jpg',
        title: 'Pin 1'
    },
    {
        id: 7,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoIHN4DLJH4a1gmPzxte51sfF-btgGmuWo8w&s',
        title: 'Pin 2'
    },
    {
        id: 8,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnH9pqkTjIPQH9kW5vfpozZevL2nSf8LXlEg&s',
        title: 'Pin 3'
    },
    {
        id: 9,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXIMmur0eiOkoeqcCgfSbuSGGI71igxCiXkg&s',
        title: 'Pin 4'
    },{
        id: 10,
        image: 'https://i.pinimg.com/736x/13/0b/32/130b322657873dbee66b3f71e6e0e4e6.jpg',
        title: 'Pin 5'
    }
]
export default function Home(){
    return (
        <div className="home-page">
            <aside className="sidebar">
                <div className="sidebar-top">
                    <div className="logo-circle">
                        <Icon icon="logos:pinterest"/>
                    </div>

                    <div className="side-icon">
                        <Icon icon="mdi:home-outline"/>
                    </div>

                    <div className="side-icon">
                        <Icon icon="mdi:plus-box-outline"/>
                    </div>

                    <div className="side-icon notification-icon">
                        <Icon icon="mdi:bell-outline"/>
                        <span className="badge">99+</span>
                    </div>

                    <div className="side-icon">
                        <Icon icon="mdi:message-processing-outline"/>
                    </div>
                </div>
                <div className="sidebar-bottom">
                    <div className="side-icon">
                        <Icon icon="mdi:cog-outline"/>
                    </div>
                </div>
            </aside>
            <main className="content">
                <div className="top-bar">
                    <div className="search-box">
                        <Icon icon="mdi:magnify" className="search-icon"/>
                        <input type="text" placeholder="Search..."/>
                    </div>
                    <div className="profile-circle">K</div>
                </div>
                <div className="tabs">
                    <button className="tab active" >All</button>
                    <button className="tab">hi</button>
                </div>
                <div className="pin-grid">
                    {pins.map((pin)=> (
                        <div className="pin-card" key={pin.id}>
                            <img src={pin.image} alt={pin.title}/>
                        </div>))}
                </div>
            </main>
        </div>
    )
}
