import React, { useState, useEffect } from "react";
import Sidebar, { SidebarBody, SidebarLink } from "../../Components/sidebar";
import {
  IconHome,
  IconUser,
  IconSettings,
  IconLogout,
  IconBellRingingFilled,
  IconCoinFilled,
  IconPlus,
} from "@tabler/icons-react";
import Footer from "../../Components/Footer";
import { getProfile } from "../api/profileApi"; // Adjust path accordingly


const links = [
  { label: "Overview", href: "/dashboard", icon: <IconHome /> },
  { label: "Profile", href: "/dashboard/profile", icon: <IconUser /> },
  { label: "Browse Fundraise ", href: "/dashboard/browsefundraiser", icon: <IconSettings /> },
  { label: "Withdraw", href: "/dashboard/withdraw", icon: <IconCoinFilled /> },
  { label: "Messages", href: "/dashboard/messages", icon: <IconBellRingingFilled /> },
  { label: "Start Fundraiser", href: "/dashboard/start-fundraiser", icon: <IconPlus /> },
];


const logoutLink = {
  label: "Logout",
  href: "/",
  icon: <IconLogout />,
};


const RELATIONSHIPS = [
  "Father",
  "Mother",
  "Spouse",
  "Son",
  "Daughter",
  "Brother",
  "Sister",
  "Other",
];


const OCCUPATIONS = [
  "Self Employed",
  "Businessman",
  "Salaried",
  "Government Employee",
  "Student",
  "Retired",
  "Unemployed",
  "Other",
];


const COUNTRIES = [
  { name: "India", code: "+91" },
  { name: "United States", code: "+1" },
  { name: "United Kingdom", code: "+44" },
  { name: "Australia", code: "+61" },
  { name: "Canada", code: "+1" },
  { name: "Pakistan", code: "+92" },
  { name: "Bangladesh", code: "+880" },
  { name: "Nepal", code: "+977" },
];


const ProfilePage: React.FC = () => {
  // Profile basic info states
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [address, setAddress] = useState<string>("");
  const [occupation, setOccupation] = useState<string>(OCCUPATIONS[0]);



  const [education, setEducation] = useState<string>("");
  const [bio, setBio] = useState<string>("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);


  // Family members state
  const [family, setFamily] = useState<{ _id?: string; name: string; relation: string }[]>([]);


  // Load profile on mount
  useEffect(() => {
    getProfile()
      .then((res) => {
        const data = res.data;
        setFirstName(data.firstName || "");
        setLastName(data.lastName || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        const selectedCountry = COUNTRIES.find((c) => c.code === data.country);
        setCountry(selectedCountry || COUNTRIES[0]);
        setAddress(data.address || "");
        setOccupation(typeof data.occupation === "string" ? data.occupation : OCCUPATIONS[0]);
        setEducation(data.education || "");
        setBio(data.bio || "");
        setFamily(data.family || []);
      })
      .catch(() => {
        // Handle error if needed
      });
  }, []);


  // Family member handlers
  const handleAddMember = () => {
    setFamily([...family, { name: "", relation: "" }]);
  };


  const handleMemberChange = (
    idx: number,
    key: "name" | "relation",
    value: string
  ) => {
    setFamily(family.map((f, i) => (i === idx ? { ...f, [key]: value } : f)));
  };


  const removeMember = (idx: number) => {
    setFamily(family.filter((_, i) => i !== idx));
  };


  // Form submit handler - sends all profile data with avatar and family members
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();


      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("country", country.code);
      formData.append("address", address);
      formData.append("occupation", occupation);
      formData.append("education", education);
      formData.append("bio", bio);


      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }


      formData.append("family", JSON.stringify(family));


      const response = await fetch("/api/profile", {
        method: "POST", // change to PUT if your backend requires
        body: formData,
      });


      if (!response.ok) throw new Error("Failed to update profile");


      alert("Profile updated successfully!");
    } catch {
      alert("Failed to update profile.");
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-300 to-white">
      <div className="flex min-h-screen">
        <Sidebar className="w-[300px] shrink-0">
          <SidebarBody className="justify-between gap-10 pb-180 pt-30">
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <SidebarLink key={link.href} link={link} />
              ))}
            </div>
            <div className="border-t border-gray-200 pt-4">
              <SidebarLink link={logoutLink} />
            </div>
          </SidebarBody>
        </Sidebar>


        <main className="flex-grow pt-0 px-110 pb-8" style={{ minHeight: "100vh" }}>
          <div className="max-w-2xl w-full">
            <h1 className="text-3xl font-bold text-gray-950 mb-6">Edit My Profile</h1>


            <div className="bg-white rounded-lg shadow-md pt-2 px-6 pb-6 space-y-8">
              {/* Profile Picture and Basic Info */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                  {avatarFile ? (
                    <img
                      src={URL.createObjectURL(avatarFile)}
                      alt="avatar preview"
                      className="w-20 h-20 object-cover"
                    />
                  ) : (
                    <IconUser className="w-10 h-10 text-gray-900" />
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => (e.target.files ? setAvatarFile(e.target.files[0]) : null)}
                  className="ml-4"
                />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{firstName} {lastName}</h2>
                  <p className="text-gray-900">{email}</p>
                </div>
              </div>


              <form className="space-y-8" onSubmit={handleSubmit}>
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">First Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                </div>


                {/* Email and Phone with Country Code */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">Phone</label>
                    <div className="flex">
                      <select
                        className="border border-gray-300 rounded-l-md px-2 py-2 bg-gray-100 focus:outline-none placeholder:text-black text-black"
                        value={country.code}
                        onChange={(e) => {
                          const c = COUNTRIES.find((ct) => ct.code === e.target.value);
                          if (c) setCountry(c);
                        }}
                      >
                        {COUNTRIES.map((cty) => (
                          <option key={cty.code} value={cty.code} className="text-black">
                            {cty.name} ({cty.code})
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        className="w-full px-3 py-2 border-t border-b border-r border-gray-300 rounded-r-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>


                {/* Address */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-1">Address</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="123 Main St, Springfield"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>


                {/* Occupation & Education */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">Occupation</label>
                    <select
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      {OCCUPATIONS.map((occ) => (
                        <option key={occ} value={occ} className="text-black">
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">Education</label>
                    <input
                      type="text"
                      placeholder="College/University name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                    />
                  </div>
                </div>


                {/* Bio */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-1">Bio</label>
                  <textarea
                    rows={4}
                    placeholder="Brief bio"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>


                {/* Family Members Section */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-bold text-gray-900">Family Members</label>
                    <button
                      type="button"
                      className="flex items-center text-orange-600 px-2 py-1 rounded hover:bg-orange-50"
                      onClick={handleAddMember}
                    >
                      <IconPlus className="w-4 h-4 mr-1" /> Add Member
                    </button>
                  </div>
                  <div className="space-y-4">
                    {family.length === 0 && (
                      <div className="text-gray-900 text-sm">No family members added.</div>
                    )}
                    {family.map((member, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-orange-50 p-3 rounded-md">
                        <select
                          className="border border-orange-300 rounded px-2 py-1 placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-300"
                          value={member.relation}
                          onChange={(e) => handleMemberChange(idx, "relation", e.target.value)}
                          required
                        >
                          <option value="" className="text-black">Select Relation</option>
                          {RELATIONSHIPS.map((rel) => (
                            <option key={rel} value={rel} className="text-black">{rel}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          placeholder="Name"
                          className="border border-orange-600 rounded px-2 py-1 flex-1 placeholder:text-black text-black focus:outline-none focus:ring-2 focus:ring-orange-300"
                          value={member.name}
                          onChange={(e) => handleMemberChange(idx, "name", e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          className="text-red-500 px-2 py-1 hover:bg-red-100 rounded"
                          onClick={() => removeMember(idx)}
                          title="Remove"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>


                {/* Save button */}
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-orange-400 text-white px-6 py-2 rounded-md hover:from-orange-600 hover:to-orange-500 transition-colors"
                >
                  Save Changes
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>


      <Footer />
    </div>
  );
};


export default ProfilePage;
