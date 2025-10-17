import profilePic from './assets/A24190.JPG'
function Card(){
    return(
        <div className="card">
            <img className='card-image' alt="profile picture" src={profilePic} ></img>
            <h2 className='card-title'>Nguyen Vu Thanh Tinh</h2>
            <p lassName='card-text'>Student at International University</p>
        </div>
    );
}

export default Card