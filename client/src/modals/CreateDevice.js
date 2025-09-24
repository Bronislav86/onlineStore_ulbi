import React, {useContext, useEffect, useState} from 'react';
import {Button, Dropdown, DropdownMenu, Form, Modal, Row, Col} from "react-bootstrap";
import {Context} from "../index";
import {createDevice, fetchBrands, fetchDevices, fetchTypes} from "../http/deviceApi";
import {observer} from "mobx-react-lite";


const CreateDevice = observer (({show, onHide}) => {

    const {device} = useContext(Context);
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [file, setFile] = useState(null);
    const [type, setType] = useState(null);
    const [brand, setBrand] = useState(null);
    const [info, setInfo] = useState([]);

    useEffect(() => {
        fetchTypes().then(data => device.setTypes(data));
        fetchBrands().then(data => device.setBrands(data));
        fetchDevices().then(data => device.setDevices(data.rows));
    }, [])

    const addInfo = () => {
        setInfo([...info, {title: '', description: '', number:Date.now()}]);
    }
    const removeInfo = (number) => {
        setInfo(info.filter(item => item.number !== number));
    }

    const selectFile = (e) => {
        setFile(e.target.files[0]);
    }

    const changeInfo = (key, value, number) => {
        setInfo(info.map(item => item.number === number ? {...item, [key]: value } : item));
    }

    const addDevice = () => {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('price', `${price}`);
        formData.append('img', file)
        formData.append('brandId', device.selectedBrand.id)
        formData.append('typeId', device.selectedType.id)
        formData.append('info', JSON.stringify(info));
        createDevice(formData).then(data => onHide())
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
                    <Dropdown.Toggle aria-controls="dropdown">{device.selectedType.name || 'Выберите тип'}</Dropdown.Toggle>
                    <DropdownMenu>{device.types.map(type =>
                        <Dropdown.Item
                            onClick={() => device.setSelectedType(type)}
                            key={type.id}>{type.name}
                        </Dropdown.Item>)
                    }</DropdownMenu>
                </Dropdown>
                <Dropdown className={'mt-2 mb-2'}>
                    <Dropdown.Toggle aria-controls="dropdown">{device.selectedBrand.name || 'Выберите брэнд'}</Dropdown.Toggle>
                    <DropdownMenu>{device.brands.map(brand =>
                        <Dropdown.Item
                            onClick={() => device.setSelectedBrand(brand)}
                            key={brand.id}>{brand.name}
                        </Dropdown.Item>)
                    }</DropdownMenu>
                </Dropdown>
                <Form>
                    <Form.Control
                        className={'mt-3'}
                        onChange={e => setName(e.target.value)}
                        placeholder={'Введите название устройства'}
                        value={name}
                    />
                    <Form.Control
                        className={'mt-3'}
                        onChange={e => setPrice(Number(e.target.value))}
                        placeholder={'Введите стоимость устройства'}
                        type="number"
                        value={price}
                    />
                    <Form.Control
                        className={'mt-3'}
                        type="file"
                        onChange={selectFile}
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
                                    onChange={(e) => changeInfo('title', e.target.value, i.number)}
                                    value={i.title}
                                />
                            </Col><Col md={4}>
                                <Form.Control
                                    placeholder='Введите описание свойства'
                                    onChange={(e) => changeInfo('description', e.target.value, i.number)}
                                    value={i.description}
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
                <Button variant={'outline-success'} onClick={addDevice}>Добавить</Button>
            </Modal.Footer>
        </Modal>
    );
});

export default CreateDevice;
//2.32.33 не работает добавление девайса - проблема гдето в crateDevice...