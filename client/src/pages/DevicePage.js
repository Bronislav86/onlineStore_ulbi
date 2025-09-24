import React, {useContext, useEffect, useState} from 'react';
import {Container, Row, Image, Card, Button} from "react-bootstrap";
import Col from "react-bootstrap/Col";
import bigStar from "../assets/bigStar.png";
import {useParams} from "react-router-dom";
import {fetchOneDevice} from "../http/deviceApi";
import {Context} from "../index";

const DevicePage = () => {
    // const device = {id: 1, name: '12Pro', price: 100000, rating: 1, img: '...'};
    // const description = [
    //     {id:1, title: 'Оперативная память', description: '5 Гб'},
    //     {id:2, title: 'Камера', description: '12 Мп'},
    //     {id:3, title: 'Процессор', description: 'Пентиум 3'},
    //     {id:4, title: 'Кол-во ядер', description: '8'},
    //     {id:5, title: 'Аккумулятор', description: '4000 mAh'},
    // ];

    const [device, setDevice] = useState({info: []});
    const {id} = useParams();
    const devices = useContext(Context);
    const brand = devices.device.brands.find(b => b.id === device.brandId)

    useEffect(() => {
        fetchOneDevice(id).then(data => setDevice(data));
    },[])

    return (
        <Container>
            <Row>
                <Col md={4} className="mt-3">
                    <Image width={300} height={300} src={process.env.REACT_APP_API_URL + device.img} />
                </Col>
                <Col md={4}>
                    <Row className="d-flex flex-column align-items-center">
                        {
                            <h2 className={'text-center'}>{brand ? brand.name + ' ' + device.name : device.name}</h2>
                        }
                        <div style={{background: `url(${bigStar}) no-repeat center center`, width:270, height:270, backgroundSize:'cover', fontSize:64}}
                             className={'d-flex justify-content-center align-items-center'}>
                            {device.rating}
                        </div>
                    </Row>
                </Col>
                <Col md={4}>
                    <Card
                        className="d-flex flex-column align-items-center mt-3 justify-content-around"
                        style={{width:300, height:300, fontSize:32, border: '5px solid lightgray'}}>
                        <h3>От: {device.price} руб.</h3>
                        <Button variant={'outline-dark'}>Добавить в корзину</Button>
                    </Card>
                </Col>
            </Row>
            <Row
                className="d-flex flex-column mt-4"
                style={{marginLeft: 0}}>
                <h1>Характеристики</h1>
                {device.info.map(info =>
                    <Row key={info.id} style={{background: info.id % 2 !== 0 ? 'lightgray' : 'transparent', padding: 10}}>
                        {info.title}: {info.description}
                    </Row>
                )}
            </Row>
        </Container>
    );
};

export default DevicePage;
