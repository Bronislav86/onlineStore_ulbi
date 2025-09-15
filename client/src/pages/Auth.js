import React, {useContext, useState} from 'react';
import {Button, Card, Container, Form, Row} from "react-bootstrap";
import {NavLink, useLocation, useNavigate} from "react-router-dom";
import {LOGIN_ROUTE, REGISTRATION_ROUTE, SHOP_ROUTE} from "../utils/consts";
import {login, registration} from "../http/userApi";
import {observer} from "mobx-react-lite";
import {Context} from "../index";


const Auth = observer(() => {
    const {user} = useContext(Context);
    const location = useLocation();
    const navigate = useNavigate();
    const isLogin = location.pathname === LOGIN_ROUTE;
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const click = async () => {
        try {
            let date;
            if (isLogin) {
                date = await login(email, password);
            }else {
                date = await registration(email, password);
            }
            user.setUser(date);
            user.setIsAuth(true);
            navigate(SHOP_ROUTE);
        } catch (e) {
            alert(e.response.data.message);
        }
    }
    return (
        <Container
            className="d-flex justify-content-center align-items-center"
            style={{height: window.innerHeight - 54, width: '100%'}}
        >
        <Card style={{width: 600}} className="p-5">
            <h2 className={'m-auto'}>
                {isLogin ? 'Авторизация' : 'Регистрация'}
            </h2>
            <Form className="d-flex flex-column">
                <Form.Control
                    className="mt-2"
                    placeholder={'Введите e-mail:'}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <Form.Control
                    className="mt-2"
                    placeholder={'Введите Пароль:'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    type="password"
                />
                <Row className={'d-flex justify-content-between mt-3 p-3'}>
                    {isLogin ?
                    <div style={{maxWidth: '100% !important'}}>
                        Нет аккаунта? <NavLink to={REGISTRATION_ROUTE}>Зарегистрируйся!</NavLink>
                    </div>
                        :
                        <div>
                            Есть аккаунт? <NavLink to={LOGIN_ROUTE}>Войдите!</NavLink>

                        </div>
                    }
                    <Button onClick={click} variant={'outline-success'}>{isLogin ? 'Войти' : 'Регистрация'}</Button>
                </Row>
            </Form>
        </Card>
        </Container>
    );
});

export default Auth;
