// @refresh reset
import React, { useState, useEffect, useRef } from "react";
import Script from "next/script";
import {
  GoogleMap,
  LoadScript,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";
import { Accordion, Badge, Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import searchIcon from "../../../public/svgs/searchSVG.svg";
import closeIcon from "../../../public/svgs/close-icon.svg";
import locationImg from "../../../public/svgs/locatioins.svg";
import teleIcon from "../../../public/svgs/tele.svg";
import directionsIcon from "../../../public/svgs/direction.svg";
import timmingIcon from "../../../public/svgs/timeing.svg";
// import Link from "next/link";
import { mapsProps, locatings } from "@/type/interface";
import { useSearchParams } from "next/navigation";

const CustomGoogleMap: React.FC<{ locationsData?: mapsProps }> = ({
  locationsData,
}) => {
  // const searchParams = useSearchParams();
  // const queryString = searchParams.toString();
  const searchParams = useSearchParams();
  const locationName = searchParams.get("location");

  // console.log("Full path:", locationName);
  // redirect to particulaar section
  useEffect(() => {
    if (locationName) {
      handleCityClick(locationName);
      setShowBranches(locationName);
      setIsInputFocused(true);
      const el = document.getElementById("Gmap");
      if (el) {
        const yOffset = -80; // negative to move scroll position up
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }, [locationName]);

  // location filter logic
  const dataLocations = locationsData?.location_post;
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [zoomLevel, setZoomLevel] = useState(4.8);
  const [showBranches, setShowBranches] = useState<string | null>(
    locationName ? locationName : null
  );
  const [isPopover, setIsPopover] = useState<locatings | null>(null);
  const [currentLocations, setCurrentLocations] = useState<locatings[] | null>(
    dataLocations?.flatMap((city) => city.locations) || []
  );
  const [selectedLocation, setSelectedLocation] = useState<locatings | null>(
    null
  );
  const [inputValue, setInputValue] = useState(
    locationName ? locationName : ""
  );
  const [isInputFocused, setIsInputFocused] = useState(
    locationsData ? true : false
  );

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as HTMLElement).contains(event.target as Node)
      ) {
        setIsInputFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const allLocations = locationsData?.location_post.flatMap(
      (city) => city.locations
    );
    setCurrentLocations(allLocations || []);

    if (allLocations) {
      const avgLat =
        allLocations.reduce((sum, loc) => sum + parseFloat(loc.latitude), 0) /
        allLocations.length;
      const avgLng =
        allLocations.reduce((sum, loc) => sum + parseFloat(loc.longitude), 0) /
        allLocations.length;

      setMapCenter({ lat: avgLat, lng: avgLng });
      setZoomLevel(4.8);
    }
  }, [locationsData]);

  const handleLocationClick = (location: locatings) => {
    setSelectedLocation(location);
    setMapCenter({
      lat: parseFloat(location.latitude),
      lng: parseFloat(location.longitude),
    });
    setZoomLevel(15);
  };

  const handleCityClick = (city: string) => {
    setShowBranches(city);
    setInputValue(city.toLowerCase());
    const cityData = locationsData?.location_post.find(
      (loc) => loc.city === city
    );
    if (cityData) {
      const bounds = new window.google.maps.LatLngBounds();
      cityData.locations.forEach((loc) =>
        bounds.extend(
          new window.google.maps.LatLng(
            parseFloat(loc.latitude),
            parseFloat(loc.longitude)
          )
        )
      );
      setMapCenter(bounds.getCenter().toJSON());
      setZoomLevel(11);
      setCurrentLocations(cityData.locations);
    }
  };

  const handleClose = () => {
    setInputValue("");
    setIsInputFocused(false);
    setShowBranches(null);

    const allLocations = locationsData?.location_post.flatMap(
      (city) => city.locations
    );
    setCurrentLocations(allLocations || []);
    if (allLocations) {
      const avgLat =
        allLocations.reduce((sum, loc) => sum + parseFloat(loc.latitude), 0) /
        allLocations.length;
      const avgLng =
        allLocations.reduce((sum, loc) => sum + parseFloat(loc.longitude), 0) /
        allLocations.length;
      setMapCenter({ lat: avgLat, lng: avgLng });
      setZoomLevel(4.8);
    }
  };

  const filteredCities = locationsData?.location_post.filter((city) =>
    city.city.toLowerCase().includes(inputValue.toLowerCase())
  );
  // console.log(selectedLocation, "selectedLocation");

const [mapLoaded, setMapLoaded] = useState(false);
  return (
    <section className="secPad map-element" id="Gmap">
      <Container>
        <div className="locations">
          <Row>
            <Col lg={6}>
              <div className="locations_content">
                <h5
                  className="mb-3"
                  dangerouslySetInnerHTML={{
                    __html: `${locationsData?.heading}`,
                  }}
                ></h5>
                <p className="mb-4 pb-1">{locationsData?.description}</p>
                <div className="all_locations mb-4 mb-md-0" ref={dropdownRef}>
                  <div className="search_location">
                    <input
                      type="text"
                      placeholder="Enter Location"
                      className="form-control locations_input"
                      onChange={(e) => setInputValue(e.target.value)}
                      onFocus={() => setIsInputFocused(true)}
                      value={inputValue}
                    />
                    <div>
                      {isInputFocused ? (
                        <Image
                          src={closeIcon}
                          alt="ico"
                          width={24}
                          height={24}
                          className="img-fluid search_icon"
                          onClick={handleClose}
                        />
                      ) : (
                        <Image
                          src={searchIcon}
                          alt="ico"
                          width={24}
                          height={24}
                          className="img-fluid search_icon"
                        />
                      )}
                    </div>
                  </div>
                  {!isInputFocused && locationsData?.cta_text && (
                    <>
                      <div className="text-center my-3">OR </div>
                      <Link
                        href={"/contact-us"}
                        // target="_vinay"
                        // href={``}
                        className="btnwhite pointer"
                      >
                        {locationsData?.cta_text}
                      </Link>
                    </>
                  )}
                  {isInputFocused && (
                    <>
                      <p className="my-2">
                        {locationsData?.location_post.length} cities in India
                      </p>
                      <div className="locations_lists webkitscroller">
                        <ul className="city_list webkitscroller">
                          {filteredCities?.map((city) => (
                            <React.Fragment key={city.city}>
                              {showBranches !== city.city && (
                                <li
                                  className="city"
                                  onClick={() => handleCityClick(city.city)}
                                >
                                  <h6 className="fs-16">{city.city}</h6>
                                </li>
                              )}
                              {showBranches?.toLocaleLowerCase() ===
                                city.city.toLocaleLowerCase() && (
                                <div className="locations_centers">
                                  <Accordion className="border-0 border-radius-0">
                                    {city.locations.map((loc, index) => (
                                      <Accordion.Item
                                        key={index}
                                        eventKey={index.toString()}
                                        className="border-0 p-0"
                                      >
                                        <Accordion.Header
                                          onClick={() =>
                                            handleLocationClick(loc)
                                          }
                                        >
                                          <div className="d-flex flex-column gap-2">
                                            <p className="fs-16 mb-2">
                                              {loc.title}
                                            </p>
                                            <div className="badges d-flex gap-2">
                                              {loc.centers.map((center, i) => (
                                                <Badge key={i} bg="">
                                                  {center}
                                                </Badge>
                                              ))}
                                            </div>
                                          </div>
                                        </Accordion.Header>
                                        <Accordion.Body>
                                          <ul className="addrs_list">
                                            <li className="gap-2 d-flex">
                                              <Image
                                                src={locationImg}
                                                alt="icon"
                                                width={20}
                                                height={20}
                                              />
                                              <p className="fs-14">
                                                {loc.address}
                                              </p>
                                            </li>
                                            <li className="gap-2 d-flex">
                                              <Image
                                                src={teleIcon}
                                                alt="icon"
                                                width={24}
                                                height={24}
                                              />
                                              <p className="fs-14">
                                                {loc.teleNum}
                                              </p>
                                            </li>
                                            <li className="gap-2 d-flex">
                                              <Image
                                                src={timmingIcon}
                                                alt="icon"
                                                width={24}
                                                height={24}
                                              />
                                              <p className="fs-14">
                                                {" "}
                                                {loc.timings}
                                              </p>
                                            </li>
                                            <li className="gap-2 d-flex">
                                              <Image
                                                src={directionsIcon}
                                                alt="icon"
                                                width={24}
                                                height={24}
                                              />
                                              <a
                                                target="_vinay"
                                                href={`https://www.google.com/maps?${loc.address}`}
                                                rel="noopener noreferrer"
                                                className="fs-16 poppins-800 text-decoration-underline textblue"
                                              >
                                                Direction
                                              </a>
                                            </li>
                                          </ul>
                                        </Accordion.Body>
                                      </Accordion.Item>
                                    ))}
                                  </Accordion>
                                </div>
                              )}
                            </React.Fragment>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="map_custom">
                      <Script
                      
                          src="/api/maps-script"
                          strategy="afterInteractive"  // better than beforeInteractive
                          onLoad={() => setMapLoaded(true)}
                        />                
                     {mapLoaded && <GoogleMap
                        center={mapCenter}
                        zoom={zoomLevel}
                        mapContainerClassName="g_map"
                        options={{
                          streetViewControl: false,
                          mapTypeControl: true,
                        }}
                      >
                        {currentLocations?.map((location, index) => (
                          <Marker
                            key={index}
                            icon={`${location.mapicon}`}
                            position={{
                              lat: parseFloat(location.latitude),
                              lng: parseFloat(location.longitude),
                            }}
                            title={location.title}
                            onClick={() => handleLocationClick(location)}
                            onMouseOver={() => setIsPopover(location)}
                            onMouseOut={() => setIsPopover(null)}
                          >
                            {isPopover === location && (
                              <InfoWindow
                                position={{
                                  lat: parseFloat(location.latitude),
                                  lng: parseFloat(location.longitude),
                                }}
                                onCloseClick={() => setIsPopover(null)}
                              >
                                <div>
                                  <p className="fs-14">{location.title}</p>
                                  <p className="fs-14">{location.address}</p>
                                </div>
                              </InfoWindow>
                            )}
                          </Marker>
                        ))}
                      </GoogleMap>}
                
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default CustomGoogleMap;
