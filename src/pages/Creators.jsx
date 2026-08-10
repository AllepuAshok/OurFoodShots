import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaCamera,
  FaVideo,
  FaImages,
  FaArrowRight,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaCalendarAlt,
  FaClock,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaStore,
  FaExclamationCircle,
} from "react-icons/fa";

function Booking() {
  const navigate = useNavigate();

  // Creator selection is read inside the auto-select effect.

  // ======================================================
  // BOOKING STATE
  // ======================================================

  const [step, setStep] = useState(1);

  const [selectedService, setSelectedService] =
    useState("");

  const [selectedCreator, setSelectedCreator] =
    useState(null);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");

  const [details, setDetails] = useState({
    name: "",
    restaurant: "",
    email: "",
    phone: "",
    requirements: "",
  });

  const [bookingComplete, setBookingComplete] =
    useState(false);

  const [bookingLoading, setBookingLoading] =
    useState(false);

  // ======================================================
  // CREATOR STATE
  // ======================================================

  const [creators, setCreators] = useState([]);

  const [creatorsLoading, setCreatorsLoading] =
    useState(true);

  const [creatorsError, setCreatorsError] =
    useState("");

  // ======================================================
  // SERVICES
  // ======================================================

  const services = [
    {
      id: "photography",
      title: "Food Photography",
      price: 500,
      description:
        "Professional food photos for menus, websites and social media.",
      icon: <FaCamera />,
    },
    {
      id: "reels",
      title: "Instagram Reels",
      price: 700,
      description:
        "Creative short-form videos designed for Instagram and social media.",
      icon: <FaVideo />,
    },
    {
      id: "combo",
      title: "Photos + Reels",
      price: 1000,
      description:
        "Complete content package including professional photos and reels.",
      icon: <FaImages />,
    },
  ];

  // ======================================================
  // TIME SLOTS
  // ======================================================

  const timeSlots = [
    "09:00 AM",
    "10:30 AM",
    "12:00 PM",
    "02:00 PM",
    "03:30 PM",
    "05:00 PM",
    "06:30 PM",
  ];

  // ======================================================
  // LOAD REAL CREATORS FROM BACKEND
  // ======================================================

  useEffect(() => {
    let ignore = false;

    const loadCreators = async () => {
      try {
        setCreatorsLoading(true);
        setCreatorsError("");

        const response = await fetch(
          "http://localhost:5000/api/users/creators"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to load creators."
          );
        }

        const creatorList = Array.isArray(data.creators)
          ? data.creators
          : [];

        if (!ignore) {
          setCreators(creatorList);

          // Automatically select the creator when this page
          // was opened from the "Book Creator" button.
          const creatorId = new URLSearchParams(
            window.location.search
          ).get("creator");

          if (creatorId) {
            const foundCreator = creatorList.find(
              (creator) =>
                String(creator?._id) === String(creatorId)
            );

            if (foundCreator) {
              setSelectedCreator(foundCreator);
            }
          }
        }
      } catch (error) {
        console.error(
          "Load Creators Error:",
          error
        );

        if (!ignore) {
          setCreatorsError(
            error.message ||
              "Unable to load creators."
          );
        }
      } finally {
        if (!ignore) {
          setCreatorsLoading(false);
        }
      }
    };

    loadCreators();

    return () => {
      ignore = true;
    };
  }, []);

  // If a creator came from "Book Creator", Step 2 is skipped.
  const creatorWasPreselected = Boolean(
    selectedCreator &&
    new URLSearchParams(window.location.search).get("creator")
  );

  // ======================================================
  // SELECTED SERVICE
  // ======================================================

  const selectedServiceData = services.find(
    (service) =>
      service.id === selectedService
  );

  // ======================================================
  // DETAILS CHANGE
  // ======================================================

  const handleDetailsChange = (event) => {
    const { name, value } = event.target;

    setDetails((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ======================================================
  // VALIDATION
  // ======================================================

  const detailsValid =
    details.name.trim() &&
    details.restaurant.trim() &&
    details.email.trim() &&
    details.phone.trim();

  const scheduleValid =
    date && time && location.trim();

  // ======================================================
  // CONFIRM BOOKING
  // ======================================================

  const handleConfirmBooking = async () => {
    try {
      if (!selectedServiceData) {
        alert("Please select a service.");
        setStep(1);
        return;
      }

      if (!selectedCreator) {
        alert("Please select a creator.");
        setStep(2);
        return;
      }

      if (!scheduleValid) {
        alert("Please complete the schedule.");
        setStep(3);
        return;
      }

      if (!detailsValid) {
        alert("Please complete your details.");
        setStep(4);
        return;
      }

      const token =
        localStorage.getItem("token");

      if (!token) {
        navigate("/login", {
          state: {
            from: "/booking",
          },
        });

        return;
      }

      setBookingLoading(true);

      // ==================================================
      // BOOKING DATA
      // ==================================================

      const bookingData = {
        service: {
          id: selectedServiceData.id,
          title: selectedServiceData.title,
          price: selectedServiceData.price,
        },

        creator: {
          creatorId: selectedCreator._id,
          name: selectedCreator.name,
        },

        date,
        time,
        location: location.trim(),

        customer: {
          name: details.name.trim(),

          restaurant:
            details.restaurant.trim(),

          email: details.email
            .trim()
            .toLowerCase(),

          phone: details.phone.trim(),

          requirements:
            details.requirements.trim(),
        },
      };

      console.log(
        "Sending booking:",
        bookingData
      );

      // ==================================================
      // CREATE BOOKING
      // ==================================================

      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify(
            bookingData
          ),
        }
      );

      const data = await response.json();

      console.log(
        "Booking response:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to create booking."
        );
      }

      setBookingComplete(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    } catch (error) {
      console.error(
        "Booking Error:",
        error
      );

      alert(
        error.message ||
          "Unable to create booking."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  // ======================================================
  // BOOKING SUCCESS
  // ======================================================

  if (bookingComplete) {
    return (
      <section className="min-h-screen bg-black text-white pt-32 pb-20 px-6 flex items-center justify-center">

        <div className="max-w-2xl w-full text-center">

          <div className="w-24 h-24 mx-auto bg-yellow-400 text-black rounded-full flex items-center justify-center text-5xl">
            <FaCheckCircle />
          </div>

          <p className="text-yellow-400 font-semibold mt-8">
            BOOKING CREATED
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-3">
            Your Shoot Is{" "}
            <span className="text-yellow-400">
              Requested!
            </span>
          </h1>

          <p className="text-gray-400 mt-5">
            Thanks {details.name}. Your
            booking request has been created
            successfully.
          </p>

          <p className="text-gray-500 text-sm mt-2">
            You can track the booking status
            from My Bookings.
          </p>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mt-10 text-left">

            <div className="space-y-5">

              <div className="flex justify-between gap-5">
                <span className="text-gray-500">
                  Service
                </span>

                <span className="font-semibold text-right">
                  {selectedServiceData?.title}
                </span>
              </div>

              <div className="flex justify-between gap-5">
                <span className="text-gray-500">
                  Preferred Creator
                </span>

                <span className="font-semibold text-right">
                  {selectedCreator?.name}
                </span>
              </div>

              <div className="flex justify-between gap-5">
                <span className="text-gray-500">
                  Date
                </span>

                <span className="font-semibold">
                  {date}
                </span>
              </div>

              <div className="flex justify-between gap-5">
                <span className="text-gray-500">
                  Time
                </span>

                <span className="font-semibold">
                  {time}
                </span>
              </div>

              <div className="flex justify-between gap-5">
                <span className="text-gray-500">
                  Location
                </span>

                <span className="font-semibold text-right">
                  {location}
                </span>
              </div>

              <div className="border-t border-zinc-700 pt-5 flex justify-between">

                <span className="font-bold">
                  Estimated Price
                </span>

                <span className="text-yellow-400 text-2xl font-bold">
                  ₹
                  {selectedServiceData?.price}
                </span>

              </div>

            </div>

          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

            <button
              type="button"
              onClick={() =>
                navigate("/my-bookings")
              }
              className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              View My Bookings
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="border border-zinc-700 px-8 py-4 rounded-xl font-bold hover:border-yellow-400 transition"
            >
              Back to Home
            </button>

          </div>

        </div>

      </section>
    );
  }

  // ======================================================
  // BOOKING PAGE
  // ======================================================

  return (
    <section className="min-h-screen bg-black text-white pt-32 pb-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* ==================================================
            BACK TO PREVIOUS PAGE
        ================================================== */}

        <div className="mb-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-yellow-300 hover:scale-105 transition duration-200"
          >
            <FaArrowLeft />
            Back
          </button>
        </div>

        {/* ==================================================
            PROGRESS
        ================================================== */}

        <div className="flex flex-wrap justify-center items-center gap-3 mb-14 text-sm">

          {[1, 2, 3, 4, 5].map(
            (number) => {

              const labels = {
                1: "Service",
                2: "Creator",
                3: "Schedule",
                4: "Details",
                5: "Summary",
              };

              return (
                <div
                  key={number}
                  className="flex items-center gap-3"
                >

                  <button
                    type="button"
                    onClick={() => {
                      if (number < step) {
                        setStep(number);
                      }
                    }}
                    className={`px-4 py-2 rounded-full font-semibold transition ${
                      step >= number
                        ? "bg-yellow-400 text-black"
                        : "text-gray-500"
                    }`}
                  >
                    {number}.{" "}
                    {labels[number]}
                  </button>

                  {number !== 5 && (
                    <span className="text-gray-600">
                      →
                    </span>
                  )}

                </div>
              );
            }
          )}

        </div>

        {/* ==================================================
            STEP 1 - SERVICE
        ================================================== */}

        {step === 1 && (
          <>
            <PageHeading
              small="BOOK A SHOOT"
              title="What Do You"
              highlight="Need?"
              description="Select the type of content you want for your food business."
            />

            <div className="grid md:grid-cols-3 gap-6 mt-14">

              {services.map((service) => {

                const selected =
                  selectedService ===
                  service.id;

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() =>
                      setSelectedService(
                        service.id
                      )
                    }
                    className={`text-left p-8 rounded-3xl border transition duration-300 ${
                      selected
                        ? "border-yellow-400 bg-yellow-400/10"
                        : "border-zinc-800 bg-zinc-900 hover:border-yellow-400/50"
                    }`}
                  >

                    <div className="text-yellow-400 text-4xl">
                      {service.icon}
                    </div>

                    <h2 className="text-2xl font-bold mt-6">
                      {service.title}
                    </h2>

                    <p className="text-gray-400 mt-3 leading-7">
                      {service.description}
                    </p>

                    <p className="text-yellow-400 text-3xl font-bold mt-6">
                      ₹{service.price}
                    </p>

                    {selected && (
                      <p className="text-yellow-400 font-semibold mt-4">
                        ✓ Selected
                      </p>
                    )}

                  </button>
                );
              })}

            </div>

            <NextButton
              disabled={!selectedService}
              onClick={() => {
                if (creatorWasPreselected) {
                  setStep(3);
                } else if (selectedCreator) {
                  setStep(3);
                } else {
                  setStep(2);
                }
              }}
              text={
                creatorWasPreselected || selectedCreator
                  ? "Continue to Schedule"
                  : "Choose Creator"
              }
            />

          </>
        )}

        {/* ==================================================
            STEP 2 - CREATOR
        ================================================== */}

        {step === 2 && (
          <>

            <PageHeading
              small="STEP 2"
              title="Choose Your"
              highlight="Creator"
              description="Choose your preferred creator for the shoot."
            />

            {!creatorsLoading &&
              selectedCreator &&
              creatorWasPreselected && (
                <div className="max-w-3xl mx-auto mt-8 bg-yellow-400/10 border border-yellow-400/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <p className="text-yellow-400 font-bold">
                      Creator selected
                    </p>
                    <p className="text-gray-300 text-sm mt-1">
                      {selectedCreator.name} was selected from the creator page.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCreator(null)}
                    className="border border-zinc-700 px-4 py-2 rounded-lg text-gray-300 hover:border-yellow-400 hover:text-yellow-400 transition"
                  >
                    Change Creator
                  </button>
                </div>
              )}

            {creatorsLoading ? (

              <div className="text-center mt-16">

                <div className="w-10 h-10 border-4 border-zinc-700 border-t-yellow-400 rounded-full animate-spin mx-auto" />

                <p className="text-gray-400 mt-4">
                  Loading creators...
                </p>

              </div>

            ) : creatorsError ? (

              <div className="max-w-xl mx-auto mt-14 bg-red-500/10 border border-red-500/30 rounded-2xl p-6 text-center">

                <FaExclamationCircle className="text-red-400 text-3xl mx-auto" />

                <p className="text-red-400 mt-3">
                  {creatorsError}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    window.location.reload()
                  }
                  className="mt-5 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold"
                >
                  Try Again
                </button>

              </div>

            ) : creators.length === 0 ? (

              <div className="max-w-xl mx-auto mt-14 bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center">

                <FaCamera className="text-yellow-400 text-4xl mx-auto" />

                <h2 className="text-xl font-bold mt-4">
                  No Creators Available
                </h2>

                <p className="text-gray-400 mt-2">
                  Creator accounts have not
                  been added yet.
                </p>

              </div>

            ) : (

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

                {creators.map(
                  (creator) => {

                    const selected =
                      selectedCreator?._id ===
                      creator._id;

                    return (
                      <button
                        key={creator._id}
                        type="button"
                        onClick={() =>
                          setSelectedCreator(
                            creator
                          )
                        }
                        className={`relative text-left rounded-3xl border p-7 transition duration-300 ${
                          selected
                            ? "border-yellow-400 bg-yellow-400/10"
                            : "border-zinc-800 bg-zinc-900 hover:border-yellow-400/50"
                        }`}
                      >

                        {selected && (
                          <div className="absolute top-4 right-4 bg-yellow-400 text-black rounded-full p-2">
                            <FaCheckCircle />
                          </div>
                        )}

                        <div className="w-20 h-20 rounded-full bg-yellow-400/10 flex items-center justify-center">
                          <FaUser className="text-yellow-400 text-3xl" />
                        </div>

                        <h2 className="text-2xl font-bold mt-6">
                          {creator.name}
                        </h2>

                        <p className="text-yellow-400 mt-2 capitalize">
                          Food Content Creator
                        </p>

                        <div className="mt-5">

                          <p className="text-gray-500 text-sm">
                            Creator Email
                          </p>

                          <p className="text-gray-300 mt-1 break-all">
                            {creator.email}
                          </p>

                        </div>

                        {selected && (
                          <p className="text-yellow-400 font-semibold mt-6">
                            ✓ Selected Creator
                          </p>
                        )}

                      </button>
                    );
                  }
                )}

              </div>

            )}

            <NavigationButtons
              back={() => setStep(1)}
              next={() => setStep(3)}
              disabled={
                !selectedCreator ||
                creatorsLoading
              }
            />

          </>
        )}

        {/* ==================================================
            STEP 3 - SCHEDULE
        ================================================== */}

        {step === 3 && (
          <>

            <PageHeading
              small="STEP 3"
              title="Schedule Your"
              highlight="Shoot"
              description="Choose your preferred date, time and shoot location."
            />

            <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-7 md:p-10 mt-14">

              <label className="block mb-3 font-semibold">
                <FaCalendarAlt className="inline text-yellow-400 mr-2" />
                Select Date
              </label>

              <input
                type="date"
                value={date}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(event) =>
                  setDate(
                    event.target.value
                  )
                }
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400"
              />

              <div className="mt-8">

                <label className="block mb-4 font-semibold">
                  <FaClock className="inline text-yellow-400 mr-2" />
                  Select Time
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                  {timeSlots.map(
                    (slot) => (

                      <button
                        key={slot}
                        type="button"
                        onClick={() =>
                          setTime(slot)
                        }
                        className={`py-3 rounded-xl border transition ${
                          time === slot
                            ? "bg-yellow-400 border-yellow-400 text-black font-bold"
                            : "bg-black border-zinc-700 hover:border-yellow-400"
                        }`}
                      >
                        {slot}
                      </button>

                    )
                  )}

                </div>

              </div>

              <div className="mt-8">

                <label className="block mb-3 font-semibold">
                  <FaMapMarkerAlt className="inline text-yellow-400 mr-2" />
                  Shoot Location
                </label>

                <textarea
                  value={location}
                  onChange={(event) =>
                    setLocation(
                      event.target.value
                    )
                  }
                  rows="3"
                  placeholder="Restaurant name, area, city..."
                  className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400 resize-none"
                />

              </div>

            </div>

            <NavigationButtons
              back={() =>
                setStep(creatorWasPreselected ? 1 : 2)
              }
              next={() => setStep(4)}
              disabled={!scheduleValid}
            />

          </>
        )}

        {/* ==================================================
            STEP 4 - DETAILS
        ================================================== */}

        {step === 4 && (
          <>

            <PageHeading
              small="STEP 4"
              title="Your Booking"
              highlight="Details"
              description="Tell us who we should contact about this shoot."
            />

            <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-7 md:p-10 mt-14">

              <div className="grid md:grid-cols-2 gap-5">

                <InputField
                  icon={<FaUser />}
                  label="Your Name"
                  name="name"
                  value={details.name}
                  onChange={
                    handleDetailsChange
                  }
                  placeholder="Enter your name"
                />

                <InputField
                  icon={<FaStore />}
                  label="Restaurant / Brand"
                  name="restaurant"
                  value={
                    details.restaurant
                  }
                  onChange={
                    handleDetailsChange
                  }
                  placeholder="Business name"
                />

                <InputField
                  icon={<FaEnvelope />}
                  label="Email"
                  type="email"
                  name="email"
                  value={details.email}
                  onChange={
                    handleDetailsChange
                  }
                  placeholder="Enter your email"
                />

                <InputField
                  icon={<FaPhoneAlt />}
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={details.phone}
                  onChange={
                    handleDetailsChange
                  }
                  placeholder="Enter phone number"
                />

              </div>

              <div className="mt-6">

                <label className="block text-gray-400 mb-2">
                  Special Requirements
                </label>

                <textarea
                  name="requirements"
                  value={
                    details.requirements
                  }
                  onChange={
                    handleDetailsChange
                  }
                  rows="5"
                  placeholder="Tell the creator about your food, products, style, special requests, etc."
                  className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400 resize-none"
                />

              </div>

            </div>

            <NavigationButtons
              back={() => setStep(3)}
              next={() => setStep(5)}
              disabled={!detailsValid}
              nextText="Review Booking"
            />

          </>
        )}

        {/* ==================================================
            STEP 5 - SUMMARY
        ================================================== */}

        {step === 5 && (
          <>

            <PageHeading
              small="FINAL STEP"
              title="Review Your"
              highlight="Booking"
              description="Check everything before confirming your shoot."
            />

            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-7 mt-14">

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

                <h2 className="text-2xl font-bold mb-7">
                  Booking Summary
                </h2>

                <SummaryRow
                  label="Service"
                  value={
                    selectedServiceData?.title
                  }
                />

                <SummaryRow
                  label="Preferred Creator"
                  value={
                    selectedCreator?.name
                  }
                />

                <SummaryRow
                  label="Date"
                  value={date}
                />

                <SummaryRow
                  label="Time"
                  value={time}
                />

                <SummaryRow
                  label="Location"
                  value={location}
                />

                <div className="border-t border-zinc-700 mt-6 pt-6 flex justify-between items-center">

                  <span className="font-bold">
                    Estimated Total
                  </span>

                  <span className="text-3xl text-yellow-400 font-bold">
                    ₹
                    {
                      selectedServiceData?.price
                    }
                  </span>

                </div>

              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

                <h2 className="text-2xl font-bold mb-7">
                  Contact Details
                </h2>

                <SummaryRow
                  label="Name"
                  value={details.name}
                />

                <SummaryRow
                  label="Business"
                  value={
                    details.restaurant
                  }
                />

                <SummaryRow
                  label="Email"
                  value={details.email}
                />

                <SummaryRow
                  label="Phone"
                  value={details.phone}
                />

                {details.requirements && (
                  <div className="mt-6">

                    <p className="text-gray-500 text-sm">
                      Requirements
                    </p>

                    <p className="mt-2 text-gray-300">
                      {
                        details.requirements
                      }
                    </p>

                  </div>
                )}

              </div>

            </div>

            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between gap-4 mt-10">

              <button
                type="button"
                onClick={() =>
                  setStep(4)
                }
                disabled={bookingLoading}
                className="flex justify-center items-center gap-2 border border-zinc-700 px-8 py-4 rounded-xl hover:border-yellow-400 transition"
              >
                <FaArrowLeft />
                Back
              </button>

              <button
                type="button"
                onClick={
                  handleConfirmBooking
                }
                disabled={bookingLoading}
                className="flex justify-center items-center gap-2 bg-yellow-400 text-black px-10 py-4 rounded-xl font-bold hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaCheckCircle />

                {bookingLoading
                  ? "Confirming..."
                  : "Confirm Booking"}
              </button>

            </div>

          </>
        )}

      </div>

    </section>
  );
}

// ======================================================
// PAGE HEADING
// ======================================================

function PageHeading({
  small,
  title,
  highlight,
  description,
}) {
  return (
    <div className="text-center">

      <p className="text-yellow-400 font-semibold">
        {small}
      </p>

      <h1 className="text-4xl md:text-6xl font-bold mt-3">
        {title}{" "}
        <span className="text-yellow-400">
          {highlight}
        </span>
      </h1>

      <p className="text-gray-400 mt-4">
        {description}
      </p>

    </div>
  );
}

// ======================================================
// INPUT
// ======================================================

function InputField({
  icon,
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>

      <label className="block text-gray-400 mb-2">
        {label}
      </label>

      <div className="relative">

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
          {icon}
        </span>

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required
          placeholder={placeholder}
          className="w-full bg-black border border-zinc-700 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-yellow-400"
        />

      </div>

    </div>
  );
}

// ======================================================
// NAVIGATION BUTTONS
// ======================================================

function NavigationButtons({
  back,
  next,
  disabled,
  nextText = "Continue",
}) {
  return (
    <div className="max-w-3xl mx-auto flex justify-between gap-4 mt-10">

      <button
        type="button"
        onClick={back}
        className="flex items-center gap-2 border border-zinc-700 px-7 py-4 rounded-xl hover:border-yellow-400 transition"
      >
        <FaArrowLeft />
        Back
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={next}
        className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition ${
          disabled
            ? "bg-zinc-800 text-gray-500 cursor-not-allowed"
            : "bg-yellow-400 text-black hover:bg-yellow-300"
        }`}
      >
        {nextText}
        <FaArrowRight />
      </button>

    </div>
  );
}

// ======================================================
// STEP 1 NEXT BUTTON
// ======================================================

function NextButton({
  disabled,
  onClick,
  text,
}) {
  return (
    <div className="flex justify-center mt-12">

      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={`flex items-center gap-3 px-9 py-4 rounded-xl font-bold transition ${
          disabled
            ? "bg-zinc-800 text-gray-500 cursor-not-allowed"
            : "bg-yellow-400 text-black hover:bg-yellow-300"
        }`}
      >
        {text}
        <FaArrowRight />
      </button>

    </div>
  );
}

// ======================================================
// SUMMARY ROW
// ======================================================

function SummaryRow({
  label,
  value,
}) {
  return (
    <div className="flex justify-between gap-5 py-3 border-b border-zinc-800">

      <span className="text-gray-500">
        {label}
      </span>

      <span className="font-medium text-right">
        {value || "-"}
      </span>

    </div>
  );
}

export default Booking;
