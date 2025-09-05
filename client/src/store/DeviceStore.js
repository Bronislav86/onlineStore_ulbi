import {makeAutoObservable} from "mobx";
import {Component} from "react";
import {type} from "@testing-library/user-event/dist/type";

export default class DeviceStore {

    constructor() {

        this._types = [
            {id: 1, name: "Холодильники"},
            {id: 2, name: 'Смартфоны'}
        ];

        this._brands = [
            {id: 1, name: 'Samsung'},
            {id: 2, name: 'Apple'}
        ];

        this._devices = [
            {id: 1, name: '12Pro', price: 100000, rating: 0, img: '...'},
            {id: 2, name: 'a51', price: 100000, rating: 0, img: '...'},
            {id: 3, name: 'a515', price: 100000, rating: 0, img: '...'},
            {id: 4, name: 'notePro', price: 100000, rating: 0, img: '...'},
            {id: 5, name: 'Atlant', price: 100000, rating: 0, img: '...'},
        ];
        makeAutoObservable(this);
    }

    setTypes(type) {
        this._types = type;
    }

    setBrands(brand) {
        this._brands = brand;
    }

    setDevices(device) {
        this._devices = device;
    }

    get types() {
        return this._types;
    }

    get brands() {
        return this._brands;
    }

    get devices() {
        return this._devices;
    }
}