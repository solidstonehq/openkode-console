import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { useRouter } from 'next/router';
import NavMenu from "./nav";
import SocialButton from "../common/SocialButton";
import  { TextInput }  from '@mantine/core';
import { Search } from 'tabler-icons-react';

const Menu = ({ addClass, openSearch }) => {
    const router = useRouter();
    const [scroll, setScroll] = useState(0);
    const [isToggled, setToggled] = useState(false);
    const [size, setSize] = useState(0);
    const homePage = router && router.pathname && router.pathname.split('/').length;
    const toggleTrueFalse = () => setToggled(!isToggled);

    useEffect(() => {
        document.addEventListener("scroll", () => {
            const scrollCheck = window.scrollY > 100;
            if (scrollCheck !== scroll) {
                setScroll(scrollCheck);
            }
        });

    });

    useLayoutEffect(() => {
        function updateSize() {
            setSize([window.innerWidth]);
        }
        window.addEventListener("resize", updateSize);
    }, []);

    const debounce = (func, timeout = 1000) => {
        let timer;
        return (...args) => {
          clearTimeout(timer);
          timer = setTimeout(() => { func.apply(this, args); }, timeout);
        };
      }

      const saveInput = (searchValue) => {
        router.push({
            pathname: `${router.pathname}`,
            query: { 
                search: searchValue,
                 page: 1,
                 ...(router.query.tag && { 'tag': encodeURI(router.query.tag)}),
                 ...(router.query.dynamicTag && { 'dynamicTag': router.query.dynamicTag})
                 },
          });
      }

      const processChange = debounce((value) => saveInput(value));

    return (
        <>
            <div className={scroll ? "header-sticky sticky-bar" : "header-sticky"}>
                <div className="container align-self-center position-relative">
                    <div className="main-nav float-left ">
                        <nav>
                            <ul className="main-menu d-none d-lg-inline font-medium">
                                <li>
                                    <a href="/">
                                        Home
                                    </a>
                                </li>
                                <li>
                                    <a href="/projects?tag=java">
                                        Java
                                    </a>
                                </li>
                                <li>
                                    <a href="/projects?tag=csharp">
                                        CSharp
                                    </a>
                                </li>
                                <li>
                                    <a href="/projects?tag=python">
                                        Python
                                    </a>
                                </li>
                                <li>
                                    <a href="/projects?tag=javascript">
                                        Javascript
                                    </a>
                                </li>
                                <li>
                                    <a href="/projects?tag=go">
                                        Go
                                    </a>
                                </li>
                                <li>
                                    <a href="/projects?tag=rust">
                                        Rust
                                    </a>
                                </li>
                                <li>
                                    <a href="/projects?tag=machine-learning">
                                        Machine Learning
                                    </a>
                                </li>
                                <li>
                                    <a href="/contact-us">
                                        Contact Us
                                    </a>
                                </li>
                                <li> </li>
                                <li>
                                    {( !(router && router.pathname === '/[slug]' || router && router.pathname === '/') && (homePage === 2) || (homePage === 4)) &&
                                        <>
                                            <TextInput placeholder="Search..." onChange={(event) => {
                                                processChange(event.currentTarget.value);
                                            }}  icon={<Search size="1.1rem" />}/>
                                        </>
                                    }
                                </li>
                                <li>

                                </li>
                                
                            </ul>

                            <div className={size < 991 ? "d-block d-lg-none" : "d-none"}>
                                <button onClick={toggleTrueFalse}>
                                    <span className="menu-icon mr-10">
                                        <span className="menu-icon-inner"></span>
                                    </span>
                                    Main Menu
                                </button>
                                <NavMenu isToggled={isToggled} />
                            </div>
                        </nav>
                    </div>
                    
                        <div className="float-right header-tools text-muted font-small">
                            Connect: <SocialButton />
                        </div>
                    <div className="clearfix"></div>
                </div>
            </div>
        </>
    );
};

export default Menu;
