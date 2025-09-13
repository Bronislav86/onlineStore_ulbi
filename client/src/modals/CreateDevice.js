import React, {useContext, useState} from 'react';
import {Button, Dropdown, DropdownMenu, Form, Modal, Row, Col} from "react-bootstrap";
import {Context} from "../index";
// import Col from "react-bootstrap/Col";
// import Row from "react-bootstrap/Row";


const CreateDevice = ({show, onHide}) => {
    const {device} = useContext(Context);
    const [info, setInfo] = useState([]);

    const addInfo = () => {
        setInfo([...info, {title: '', description: '', number:Date.now()}]);
    }
    const removeInfo = (number) => {
        setInfo(info.filter(item => item.number !== number));
    }

    return (
        <Modal
            show={show}
            onHide={onHide}
            size="lg"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Добавить новое устройство
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Dropdown className={'mt-2 mb-2'}>
                    <Dropdown.Toggle aria-controls="dropdown">Выберите тип</Dropdown.Toggle>
                    <DropdownMenu>{device.types.map(type =>
                        <Dropdown.Item key={type.id}>{type.name}</Dropdown.Item>)
                    }</DropdownMenu>
                </Dropdown>
                <Dropdown className={'mt-2 mb-2'}>
                    <Dropdown.Toggle aria-controls="dropdown">Выберите брэнд</Dropdown.Toggle>
                    <DropdownMenu>{device.brands.map(brand =>
                        <Dropdown.Item key={brand.id}>{brand.name}</Dropdown.Item>)
                    }</DropdownMenu>
                </Dropdown>
                <Form>
                    <Form.Control
                        className={'mt-3'}
                    placeholder={'Введите название устройства'}
                    />
                    <Form.Control
                        className={'mt-3'}
                        placeholder={'Введите стоимость устройства'}
                        type="number"
                    />
                    <Form.Control
                        className={'mt-3'}
                        type="file"
                    />
                <hr/>
                    <Button
                    variant={'outline-dark'}
                    onClick={addInfo}
                    >Добавить новое свойство
                    </Button>
                    {info.map(i =>
                        <Row className="mt-4 mb-2" key={i.number}>
                            <Col md={4}>
                                <Form.Control
                                    placeholder='Введите название свойства'
                                />
                            </Col><Col md={4}>
                                <Form.Control
                                    placeholder='Введите описание свойства'
                                />
                            </Col>
                            <Col md={4}>
                                <Button
                                    variant={'outline-danger'}
                                    onClick={() => removeInfo(i.number)}>
                                    Удалить
                                </Button>
                            </Col>
                        </Row>
                    )}
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant={'outline-danger'} onClick={onHide}>Закрыть</Button>
                <Button variant={'outline-success'} onClick={onHide}>Добавить</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CreateDevice;
