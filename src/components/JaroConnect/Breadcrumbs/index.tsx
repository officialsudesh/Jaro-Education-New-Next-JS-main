import React from 'react'
import { Breadcrumb, Container } from 'react-bootstrap';
import styles from "./breadcrumbs.module.scss"

const Breadcrumbs = () => {
  return (
    <section className={`py-3 py-md-4 ${styles['jar-breadcrumbwrap']} d-none d-md-block mt-1`}>
        <Container>
            <Breadcrumb className={`${styles['jaro-breadcrumb']} jar-breadcrumb-overide`}>
                <Breadcrumb.Item className={styles['jaro-breadcrumb__item']} href="/">
                Home
                </Breadcrumb.Item>
                <Breadcrumb.Item className={styles['jaro-breadcrumb__item']} active>Jaro Connect</Breadcrumb.Item>
            </Breadcrumb>
        </Container>
    </section>
  )
}

export default Breadcrumbs
