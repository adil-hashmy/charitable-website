import PaymentSuccessful from './PaymentSuccessful';
import StripeCheckout from "react-stripe-checkout";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import Footer from "./../components/Footer";
export default function CaseProfile() {
    const locate = useLocation();
    const { id } = useParams();
    const [caseData, setCaseData] = useState(null);
    const [paymentSuccessful, setPaymentSuccessful] = useState(false);
    const [donationAmount, setDonationAmount] = useState(0);
    const [totalAmount, setTotalAmount] = useState(null); // New state for storing total amount

    const userDataString = localStorage.getItem("userData");
    const userData = JSON.parse(userDataString);
    // console.log(userData);

    // console.log(userMail.userId);
    useEffect(() => {
        // Make an API request to fetch the case details
        axios
            .get(`/cases/${id}`)
            .then((response) => {
                setCaseData(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, [id]);

    // Function to fetch total amount
    const fetchTotalAmount = async () => {
        try {
            const response = await axios.get(`/total_amount/${id}`);
            setTotalAmount(response.data.total_amount);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (id) {
            fetchTotalAmount();
        }
    }, [id]);


    if (!caseData) {
        return <div>Loading...</div>;
    }

    const priceForStripe = donationAmount * 100;
    const handleAmountChange = (event) => {
        const amount = parseInt(event.target.value);
        setDonationAmount(amount);
    };

    const payNow = async token => {
        try {
            const response = await axios({
                url: '/payment',
                method: 'post',
                data: {
                    amount: donationAmount * 100,
                    token,
                },
            });
            if (response.status === 200 && userData.user._id != null) {
                // console.log(userMail.userId);
                console.log("payment successful");
                const paymentData = {
                    user_id: userData.user._id,
                    case_id: id,
                    total_amount: donationAmount,
                };

                const storePaymentResponse = await axios.post('/storePayment', paymentData);
                if (storePaymentResponse.status === 200) {
                    console.log('Payment data stored successfully');
                }
                else {
                    console.log("Payment data not stored!");
                }
                setPaymentSuccessful(true);
            }
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div>
            {paymentSuccessful ? (
                <PaymentSuccessful />
            ) : (
                <div>
                    {console.log(locate.state)}
                    <section className='container py-3'>
                        <div className="row">
                            <div className="col-md-8">
                                <h1>You can donate a family for a better life.</h1>
                                <div class="card my-4 py-3">
                                    <div className="container">
                                        <div className="text-center">
                                            <img src={locate.state.image} class="img-fluid rounded-start" alt="..." />
                                        </div>
                                        <div className="progress-bar px-2" style={{marginTop:"20px"}}>
                                            <div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style={{ width: "100%" }}>
                                                {/* <div class="progress-bar progress-bar-striped bg-success progress-bar-animated"  style={{ width: `${parseInt((totalAmount/caseData.amount)*100)}%`>{parseInt((totalAmount/caseData.amount)*100)}%</div>
                                                 */}
                                                 <div className="progress-bar progress-bar-striped bg-success progress-bar-animated" style={{ width: `${parseInt((totalAmount/caseData.amount)*100)}%` }}>
                                                 {parseInt((totalAmount/caseData.amount)*100)}%
                                                </div>

                                            </div>
                                        </div>
                                        <div className="row px-5">
                                            <div className="col-md-6">
                                                <p className="text-danger" style={{ marginBottom: "0" }}>Funded</p>
                                                <p className="text-danger">PKR {totalAmount}</p>
                                            </div>
                                            <div className="col-md-6" style={{ textAlign: "right" }}>
                                                <p style={{ marginBottom: "0" }}>Still Requires</p>
                                                <p>PKR {caseData.amount - totalAmount}</p>
                                            </div>
                                        </div>

                                        <div class="card-body px-5">
                                            <h1 class="card-title">{caseData.title}</h1>
            
                                            <p class="card-text">{caseData.description}</p>
                                        </div>

                                        <div className="row px-5 text-center">
                                            <div className="col-md-6">
                                                <div className="border">
                                                    <p className="text-muted" style={{ marginBottom: "0" }}>Created by</p>
                                                    <p style={{ marginBottom: "0" }}>user.username</p>
                                                    <p className="text-muted">from Lahore, Pakistan</p>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="border">
                                                    <p className="text-muted" style={{ marginBottom: "0" }}>This fundraiser will benefit</p>
                                                    <p style={{ marginBottom: "0" }}>{caseData.name}</p>
                                                    <p className="text-muted">from Lahore, Pakistan</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div style={{ border: "1px solid #ccc", padding: "5rem" }}>
  <div style={{ maxWidth: "40rem", margin: "0 auto", padding: "0 2.5rem" }}>
    <h5 style={{ textAlign: "center" }}>Supporters</h5>
    <hr />
    <p style={{ color: "#888" }}>Anonymous</p>
    <p>RS 100</p>
    <hr />
    <p style={{ color: "#888" }}>Anonymous</p>
    <p>RS 200</p>
    <hr />
    <p style={{ color: "#888" }}>Anonymous</p>
    <p>RS 300</p>
    <hr />
    <p style={{ color: "#888" }}>Anonymous</p>
    <p>RS 400</p>
    <hr />
  </div>
</div>
                            </div>

                            <div className="col-md-4 py-5">
                                <div className="border mt-2">
                                    <div className="row px-5 py-5">
                                        <h5>Donate</h5>
                                        <div className="col-md-6">
                                            <p className="text-danger" style={{ marginBottom: "0" }}>Funded</p>
                                            <p className="text-danger">PKR {totalAmount}</p>
                                        </div>
                                        <div className="col-md-6" style={{ textAlign: "right" }}>
                                            <p style={{ marginBottom: "0" }}>Still Requires</p>
                                            <p>PKR {caseData.amount - totalAmount}</p>
                                        </div>
                                        <p>Only PKR donations accepted towards this cause</p>
                                        {/* <a className="btn btn-outline-success mx-5">Complete the loan</a> */}
                                        <div className="form-group">
                                            <label htmlFor="donationAmount">Donation Amount (PKR)</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                id="donationAmount"
                                                value={donationAmount}
                                                onChange={(e) => setDonationAmount(e.target.value)}
                                            />
                                        </div>
                                        <StripeCheckout 
                                            className="btn btn-outline-success mx-1"
                                            stripeKey="pk_test_51NDdFRBHrSUC9SA6Oi6PjtmXDBX6dpnLuH98wKEZo9eVnvdPFiEG4YGnhmlsT4kL9J7DnD0UnH2G0BU3jPM2ykpo00IDjhBzZu"
                                            label="Donate now"
                                            name="Pay With Credit Card"
                                            billingAddress
                                            shippingAddress
                                            amount={priceForStripe}
                                            description={`Donation amount is RS${donationAmount}`}
                                            token={payNow}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
               <Footer />
        </div>
    );
}


