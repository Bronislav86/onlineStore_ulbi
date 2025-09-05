import React, {useContext} from 'react';
import {Context} from "../index";
import {Button, Container, Nav, Navbar} from "react-bootstrap";
import {SHOP_ROUTE} from "../utils/consts";
import {NavLink} from "react-router-dom";
import {observe} from "mobx";

const NavBar = observe(() => {
    const {user} = useContext(Context);

    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <NavLink style={{color: 'white'}} to={SHOP_ROUTE}>Купи ДЕВАЙС</NavLink>
                {user.isAuth ?
                <Nav className="ml-auto" style={{color:'white'}} >
                    <Button variant={"outline-light"} to={SHOP_ROUTE}>Админ панель</Button>
                    <Button variant={"outline-light"} to={SHOP_ROUTE}>Выйти</Button>
                </Nav>
                    :
                <Nav className="ml-auto" style={{color:'white'}} >
                    <Button variant={"outline-light"} to={SHOP_ROUTE}>Авторизация</Button>
                </Nav>
                }
            </Container>
        </Navbar>
    );
});

export default NavBar;
