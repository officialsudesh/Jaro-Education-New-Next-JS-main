import React from 'react';
import { Breadcrumb } from 'react-bootstrap';
import styles from './breadscrums.module.scss'

const Breadscrumps = () => {
    return (
        <section className='py-3'>
            <Breadcrumb className={`${styles['breadscrumps-div']}`}>
                <Breadcrumb.Item className={`${styles['breadscrumps-home']}`} href="/">Home</Breadcrumb.Item>
                <Breadcrumb.Item className={`${styles['breadscrumps-blogs']}`} active>Blogs</Breadcrumb.Item>
            </Breadcrumb>
        </section>
    );
};

export default Breadscrumps;
