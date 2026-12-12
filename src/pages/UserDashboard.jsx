import React, { useState, useEffect, useContext } from "react";
import { Shopcontext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import { getUserOrders } from "../services/orderService";
import {
  UserRound,
  Package,
  Heart,
  MapPin,
  LockKeyhole,
  LogOut,
  LayoutDashboard,
  Trash2,
  ShoppingBag,
} from "lucide-react";
import "./userdashboard.css";

const UserDashboard = ({ product }) => {
  const navigate = useNavigate();

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");

  const [activeTab, setActiveTab] = useState("Dashboard");

  const [profileData, setProfileData] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    return {
      name: savedUser?.name || "",
      email: savedUser?.email || "",
      phone: savedUser?.phone || "",
      address: savedUser?.address || "",
      state: savedUser?.state || "",
      city: savedUser?.city || "",
      pincode: savedUser?.pincode || "",
    };
  });

  // Address List
  const [addresses, setAddresses] = useState(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("loggedInUser") || "null",
    );

    return savedUser?.addresses || [];
  });

  // Address Form
  const [addressForm, setAddressForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    type: "Home",
  });

  // Add / Edit Form Visibility
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Editing Address ID
  const [editingAddressId, setEditingAddressId] = useState(null);

  // Message
  const [addressMessage, setAddressMessage] = useState("");

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={19} /> },
    { name: "My Profile", icon: <UserRound size={19} /> },
    { name: "My Orders", icon: <Package size={19} /> },
    { name: "My Wishlist", icon: <Heart size={19} /> },
    { name: "My Address", icon: <MapPin size={19} /> },
    { name: "Change Password", icon: <LockKeyhole size={19} /> },
  ];

  const { wishlist, removeFromWishlist } = useContext(Shopcontext);

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem("loggedInUser") || "null",
        );

        const data = await getUserOrders();

        console.log("MongoDB Dashboard Orders:", data);

        setOrders(Array.isArray(data) ? data : data.orders || []);
      } catch (error) {
        console.log("Fetch Orders Error:", error);
      }
    };

    fetchOrders();
  }, []);

  // Handle Profile Input Changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save Profile

  const handleSaveProfile = async () => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("loggedInUser") || "null",
      );

      const token = localStorage.getItem("token");

      if (!token) {
        setProfileMessage("Please login again.");
        return;
      }

      const userId = savedUser.id || savedUser._id;

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await fetch(`${API_URL}/api/users/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: profileData.name,
          phone: profileData.phone,
          address: profileData.address,
          state: profileData.state,
          city: profileData.city,
          pincode: profileData.pincode,
        }),
      });

      const data = await response.json();

      console.log("Profile API Response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      const updatedUser = {
        ...data.user,
        id: data.user.id || data.user._id || userId,
      };

      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

      setProfileData({
        name: updatedUser.name || "",
        email: updatedUser.email || "",
        phone: updatedUser.phone || "",
        address: updatedUser.address || "",
        state: updatedUser.state || "",
        city: updatedUser.city || "",
        pincode: updatedUser.pincode || "",
      });

      setIsEditing(false);
      setProfileMessage(toast.success("Profile updated successfully!"))
    } catch (error) {
      console.log("Profile Update Error:", error);
      setProfileMessage(error.message);
    }
  };

  // Handle Password Input Changes
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Change Password
  const handleChangePassword = async () => {
    setPasswordMessage("");
    setPasswordError("");

    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill all fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("Password must contain at least 6 characters.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError("New password must be different.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setPasswordError("Please login again.");
        return;
      }

      const response = await fetch(
       `${API_URL}/api/users/change-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password update failed.");
      }

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setPasswordMessage("Password changed successfully!");
    } catch (error) {
      console.log("Password Update Error:", error);
      setPasswordError(error.message);
    }
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setAddressForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveAddress = async () => {
    if (
      !addressForm.name.trim() ||
      !addressForm.phone.trim() ||
      !addressForm.address.trim() ||
      !addressForm.city.trim() ||
      !addressForm.pincode.trim()
    ) {
      setAddressMessage("Please fill all fields.");
      return;
    }

    let updatedAddresses;

    if (editingAddressId) {
      updatedAddresses = addresses.map((item) =>
        item.id === editingAddressId
          ? { ...addressForm, id: editingAddressId, isDefault: item.isDefault }
          : item,
      );
    } else {
      const newAddress = {
        ...addressForm,
        id: Date.now(),
        isDefault: addresses.length === 0,
      };

      updatedAddresses = [...addresses, newAddress];
    }

    const success = await saveAddressData(updatedAddresses);

    if (!success) return;

    setAddressForm({
      name: "",
      phone: "",
      address: "",
      state: "",
      city: "",
      pincode: "",
      type: "Home",
    });

    setEditingAddressId(null);
    setShowAddressForm(false);
    setAddressMessage("Address saved successfully!");
  };

  const saveAddressData = async (updatedAddresses) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setAddressMessage("Please login again.");
        return false;
      }

      const response = await fetch(`${API_URL}/api/users/address`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          addresses: updatedAddresses,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Address update failed");
      }

      const savedAddresses = (data.user.addresses || []).map((item) => ({
        ...item,
        id: item._id || item.id,
      }));

      const updatedUser = {
        ...data.user,
        id: data.user._id || data.user.id,
        addresses: savedAddresses,
      };

      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

      setAddresses(savedAddresses);

      return true;
    } catch (error) {
      console.log("Address Save Error:", error);
      setAddressMessage(error.message);
      return false;
    }
  };

  const handleEditAddress = (item) => {
    setAddressForm({
      name: item.name,
      phone: item.phone,
      address: item.address,
      state: item.state || "",
      city: item.city,
      pincode: item.pincode,
      type: item.type,
    });

    setEditingAddressId(item.id);
    setShowAddressForm(true);
    setAddressMessage("");
  };

  const handleDeleteAddress = async (id) => {
    let updatedAddresses = addresses.filter((item) => item.id !== id);

    if (
      addresses.find((item) => item.id === id)?.isDefault &&
      updatedAddresses.length > 0
    ) {
      updatedAddresses = updatedAddresses.map((item, index) => ({
        ...item,
        isDefault: index === 0,
      }));
    }

    const success = await saveAddressData(updatedAddresses);

    if (!success) return;

    setAddressMessage("Address deleted successfully!");
  };

  const handleDefaultAddress = async (id) => {
    const updatedAddresses = addresses.map((item) => ({
      ...item,
      isDefault: item.id === id,
    }));

    const success = await saveAddressData(updatedAddresses);

    if (!success) return;

    setAddressMessage("Default address updated!");
  };
  return (
    <main className="user-dashboard">
      <aside className="dashboard-sidebar" data-aos="fade-right">
        <div className="dashboard-user-info">
          <div className="dashboard-avatar">
            <UserRound size={30} />
          </div>

          <h3>Welcome {profileData.name || "User"}</h3>
          <p>{profileData.email}</p>
        </div>

        <div className="dashboard-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={activeTab === item.name ? "active" : ""}
              onClick={() => setActiveTab(item.name)}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}

          <button
            className="dashboard-logout"
            onClick={() => {
              localStorage.removeItem("loggedInUser");
              navigate("/account");
            }}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}

      <section className="dashboard-content" data-aos="fade-left">
        <div className="dashboard-heading">
          <p>MY ACCOUNT</p>
          <h2>{activeTab}</h2>
        </div>

        {/* Dashboard */}

        {activeTab === "Dashboard" && (
          <div className="dashboard-welcome">
            <h2>Welcome to Your Account!</h2>

            <p>
              Manage your profile, track your orders and explore your favourite
              fashion collections.
            </p>

            <div className="dashboard-cards">
              <div className="dashboard-card">
                <Package size={28} />
                <h3>My Orders</h3>
                <p>View your orders and track deliveries.</p>
                <button onClick={() => setActiveTab("My Orders")}>
                  View Orders
                </button>
              </div>

              <div className="dashboard-card">
                <Heart size={28} />
                <h3>My Wishlist</h3>
                <p>Explore your favourite products.</p>
                <button onClick={() => setActiveTab("My Wishlist")}>
                  View Wishlist
                </button>
              </div>

              <div className="dashboard-card">
                <UserRound size={28} />
                <h3>My Profile</h3>
                <p>Manage your personal information.</p>
                <button onClick={() => setActiveTab("My Profile")}>
                  View Profile
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Profile */}

        {activeTab === "My Profile" && (
          <div className="dashboard-section">
            <div className="profile-heading">
              <div>
                <h3>Personal Information</h3>
                <p>Manage your personal details.</p>
              </div>

              {!isEditing && (
                <button
                  className="profile-edit-btn"
                  onClick={() => {
                    setIsEditing(true);
                    setProfileMessage("");
                  }}
                >
                  Edit Profile
                </button>
              )}
            </div>

            <div className="profile-details" data-aos="fade-up">
              {/* Name */}

              <div>
                <label>Full Name</label>
                <p>{profileData.name}</p>
              </div>

              {/* Email */}

              <div>
                <label>Email Address</label>
                <p>{profileData.email}</p>
              </div>

              {/* Phone */}

              <div>
                <label>Phone Number</label>

                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleProfileChange}
                    placeholder="Enter phone number"
                  />
                ) : (
                  <p>{profileData.phone || "Not added"}</p>
                )}
              </div>

              {/* Address */}

              <div>
                <label>Address</label>

                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={profileData.address}
                    onChange={handleProfileChange}
                    placeholder="Enter your address"
                  />
                ) : (
                  <p>{profileData.address || "Not added"}</p>
                )}
              </div>

              {/* State */}
              <div>
                <label>State</label>

                {isEditing ? (
                  <input
                    type="text"
                    name="state"
                    value={profileData.state}
                    onChange={handleProfileChange}
                    placeholder="Enter your state"
                  />
                ) : (
                  <p>{profileData.state || "Not added"}</p>
                )}
              </div>

              {/* City */}

              <div>
                <label>City</label>

                {isEditing ? (
                  <input
                    type="text"
                    name="city"
                    value={profileData.city}
                    onChange={handleProfileChange}
                    placeholder="Enter your city"
                  />
                ) : (
                  <p>{profileData.city || "Not added"}</p>
                )}
              </div>

              {/* Pincode */}

              <div>
                <label>Pincode</label>

                {isEditing ? (
                  <input
                    type="text"
                    name="pincode"
                    value={profileData.pincode}
                    onChange={handleProfileChange}
                    placeholder="Enter pincode"
                  />
                ) : (
                  <p>{profileData.pincode || "Not added"}</p>
                )}
              </div>
            </div>

            {/* Save and Cancel */}

            {isEditing && (
              <div className="profile-actions">
                <button
                  className="profile-save-btn"
                  onClick={handleSaveProfile}
                >
                  Save Profile
                </button>

                <button
                  className="profile-cancel-btn"
                  onClick={() => {
                    const savedUser = JSON.parse(
                      localStorage.getItem("loggedInUser") || "null",
                    );

                    setProfileData({
                      name: savedUser?.name || "",
                      email: savedUser?.email || "",
                      phone: savedUser?.phone || "",
                      address: savedUser?.address || "",
                      city: savedUser?.city || "",
                      pincode: savedUser?.pincode || "",
                    });

                    setIsEditing(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            )}

            {profileMessage && (
              <p className="profile-success">{profileMessage}</p>
            )}
          </div>
        )}

        {/* Orders */}

        {activeTab === "My Orders" && (
          <div className="dashboard-section">
            <div className="orders-heading" data-aos="fade-up">
              <div>
                <h3>My Orders</h3>
                <p>Track and manage your recent orders.</p>
              </div>

              <span className="orders-count">{orders.length} Orders</span>
            </div>

            {orders.length === 0 ? (
              <div className="dashboard-empty">
                <Package size={35} />
                <h3>No Orders Yet</h3>
                <p>Your order history will appear here.</p>
              </div>
            ) : (
              <div className="orders-list" data-aos="fade-up">
                {orders.map((order, index) => (
                  <div
                    className="order-card"
                    key={order._id || order.orderId || index}
                  >
                    {/* Order Header */}

                    <div className="order-top">
                      <div>
                        <span>ORDER ID</span>
                        <h4>#{order.orderId}</h4>
                      </div>

                      <span className="order-status delivered">
                        {order.status}
                      </span>
                    </div>

                    {/* Products */}

                    {order.items?.map((item, index) => (
                      <div
                        className="order-product"
                        key={`${item.id}-${index}`}
                        onClick={() => navigate(`/products/${item.id}`)}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="order-product-image"
                        />

                        <div className="order-product-info">
                          <h4>{item.name}</h4>

                          <p>Size: {item.selectsize || "N/A"}</p>

                          <p>Quantity: {item.quantity}</p>
                        </div>

                        <h4 className="order-price">
                          ₹{item.price * item.quantity}
                        </h4>
                      </div>
                    ))}

                    {/* Order Footer */}

                    <div className="order-bottom">
                      <div>
                        <p>
                          Ordered:{" "}
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-IN",
                          )}
                        </p>

                        <p>
                          Payment:{" "}
                          <strong>{order.payment?.toUpperCase()}</strong>
                        </p>
                      </div>

                      <h4 className="order-total">Total: ₹{order.total}</h4>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wishlist */}

        {activeTab === "My Wishlist" && (
          <div className="dashboard-section">
            <div className="orders-heading">
              <div>
                <h3>My Wishlist</h3>
                <p>Your favourite fashion collections.</p>
              </div>

              <span className="orders-count">{wishlist.length} Items</span>
            </div>

            {wishlist.length === 0 ? (
              <div className="dashboard-empty">
                <Heart size={35} />
                <h3>Your Wishlist is Empty</h3>
                <p>Save your favourite products to see them here.</p>
              </div>
            ) : (
              <div className="wishlist-grid" data-aos="fade-up">
                {wishlist.map((product) => (
                  <div className="wishlist-product" key={product.id} onClick={()=>{ navigate(`/products/${product.id}`)}}>
                    <img src={product.image} alt={product.name} />

                    <div className="wishlist-product-info">
                      <h4>{product.name}</h4>

                      <p>₹{product.price}</p>

                      <button onClick={() => removeFromWishlist(product.id)}>
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Address */}

        {activeTab === "My Address" && (
          <div className="dashboard-section">
            <div className="orders-heading">
              <div>
                <h3>My Saved Addresses</h3>
                <p>Manage your delivery addresses.</p>
              </div>

              {!showAddressForm && (
                <button
                  className="address-add-btn"
                  onClick={() => {
                    setAddressForm({
                      name: "",
                      phone: "",
                      address: "",
                      city: "",
                      pincode: "",
                      type: "Home",
                    });

                    setEditingAddressId(null);
                    setShowAddressForm(true);
                    setAddressMessage("");
                  }}
                >
                  + Add New Address
                </button>
              )}
            </div>

            {addressMessage && (
              <p className="address-message">{addressMessage}</p>
            )}

            {/* Address Form */}

            {showAddressForm && (
              <div className="address-form"  data-aos="fade-up">
                <h3>{editingAddressId ? "Edit Address" : "Add New Address"}</h3>

                <div className="address-form-grid">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={addressForm.name}
                    onChange={handleAddressChange}
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={addressForm.phone}
                    onChange={handleAddressChange}
                  />

                  <input
                    type="text"
                    name="address"
                    placeholder="Full Address"
                    value={addressForm.address}
                    onChange={handleAddressChange}
                  />

                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={addressForm.state}
                    onChange={handleAddressChange}
                  />

                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={addressForm.city}
                    onChange={handleAddressChange}
                  />

                  <input
                    type="text"
                    name="pincode"
                    placeholder="Pincode"
                    value={addressForm.pincode}
                    onChange={handleAddressChange}
                  />

                  <select
                    name="type"
                    value={addressForm.type}
                    onChange={handleAddressChange}
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="address-form-actions">
                  <button
                    className="address-save-btn"
                    onClick={handleSaveAddress}
                  >
                    Save Address
                  </button>

                  <button
                    className="address-cancel-btn"
                    onClick={() => {
                      setShowAddressForm(false);
                      setEditingAddressId(null);
                      setAddressMessage("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Saved Addresses */}

            {addresses.length === 0 && !showAddressForm ? (
              <div className="dashboard-empty"  data-aos="fade-up">
                <MapPin size={35} />
                <h3>No Saved Addresses</h3>
                <p>Add your delivery address to continue shopping.</p>
              </div>
            ) : (
              <div className="saved-address-grid" data-aos="fade-up">
                {addresses.map((item) => (
                  <div className="saved-address-card" key={item.id}>
                    <div className="saved-address-top" >
                      <h4>
                        <MapPin size={17} />
                        {item.type}
                      </h4>

                      {item.isDefault && (
                        <span className="default-address">Default</span>
                      )}
                    </div>

                    <h4>{item.name}</h4>

                    <p>{item.phone}</p>

                    <p>{item.address}</p>

                    <p>
                      {item.city} - {item.pincode}
                    </p>

                    <p>{item.state}</p>

                    <div className="saved-address-actions">
                      <button onClick={() => handleEditAddress(item)}>
                        Edit
                      </button>

                      <button onClick={() => handleDeleteAddress(item.id)}>
                        Delete
                      </button>

                      {!item.isDefault && (
                        <button onClick={() => handleDefaultAddress(item.id)}>
                          Set as Default
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Change Password */}

        {activeTab === "Change Password" && (
          <div className="dashboard-section"  data-aos="fade-up">
            <div className="password-heading">
              <LockKeyhole size={30} />

              <div>
                <h3>Change Password</h3>
                <p>Update your account password securely.</p>
              </div>
            </div>

            <div className="password-form">
              <div>
                <label>Current Password</label>

                <input
                  type="password"
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label>New Password</label>

                <input
                  type="password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label>Confirm New Password</label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="Confirm new password"
                />
              </div>

              {passwordError && (
                <p className="password-error">{passwordError}</p>
              )}

              {passwordMessage && (
                <p className="password-success">{passwordMessage}</p>
              )}

              <button
                className="password-save-btn"
                onClick={handleChangePassword}
              >
                Update Password
              </button>
            </div>
          </div>
        )}

        {/* Logout */}

        {activeTab === "Logout" && (
          <div
            className="dashboard-section"
            onClick={() => {
              localStorage.removeItem("loggedInUser");
              localStorage.removeItem("token");
              navigate("/account");
            }}
          >
            <LogOut size={35} />
            <h3>Logout</h3>
            <p>Logout functionality will be connected with authentication.</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default UserDashboard;
