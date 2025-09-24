import Col from "react-bootstrap/Col";
import {Card, Image} from "react-bootstrap";
import star from "../assets/star.png";
import {useNavigate} from "react-router-dom";
import {DEVICE_ROUTE} from "../utils/consts";

const DeviceItem = ({currentDevice, brands}) => {
    const history = useNavigate();

    return (
        <Col md={3} onClick={() => history(DEVICE_ROUTE + '/' + currentDevice.id)}>
            <Card className={'mt-3'} style={{width: 150, cursor: 'pointer'}} border={'light'}>
                <Image width={150} height={150} src={process.env.REACT_APP_API_URL + currentDevice.img}/>
                <div className={'text-black-50 d-flex justify-content-between align-items-center mt-1'}>
                    {
                        brands.map(brand => brand.id === currentDevice.brandId ?
                            <div key={brand.id}>{brand.name}</div> : null)
                    }
                    <div className={'d-flex align-items-center'}>
                        <div>{currentDevice.rating}</div>
                        <Image width={18} height={18} src={star} alt="rating star"/>
                    </div>
                </div>
                <div>
                    {currentDevice.name}
                </div>
            </Card>
        </Col>
    );
};

export default DeviceItem;
