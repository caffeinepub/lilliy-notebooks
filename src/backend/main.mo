import List "mo:core/List";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

actor {
  type PreOrder = {
    name : Text;
    email : Text;
    notebookInterest : Text;
    message : Text;
    timestamp : Int;
  };

  type WaitlistEntry = {
    name : Text;
    email : Text;
    timestamp : Int;
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Int;
  };

  type Result = { #success : Text; #error : Text };

  module PreOrder {
    public func compare(preOrder1 : PreOrder, preOrder2 : PreOrder) : Order.Order {
      Int.compare(preOrder1.timestamp, preOrder2.timestamp);
    };
  };

  module WaitlistEntry {
    public func compare(entry1 : WaitlistEntry, entry2 : WaitlistEntry) : Order.Order {
      Int.compare(entry1.timestamp, entry2.timestamp);
    };
  };

  module ContactMessage {
    public func compare(message1 : ContactMessage, message2 : ContactMessage) : Order.Order {
      Int.compare(message1.timestamp, message2.timestamp);
    };
  };

  let preOrders = List.empty<PreOrder>();
  let waitlist = List.empty<WaitlistEntry>();
  let contactMessages = List.empty<ContactMessage>();

  public shared ({ caller }) func submitPreOrder(name : Text, email : Text, notebookInterest : Text, message : Text) : async Result {
    if (name == "" or email == "") { return #error("Name and email are required.") };
    let preOrder : PreOrder = {
      name;
      email;
      notebookInterest;
      message;
      timestamp = Time.now();
    };
    preOrders.add(preOrder);
    #success("Pre-order submitted successfully.");
  };

  public shared ({ caller }) func joinWaitlist(name : Text, email : Text) : async Result {
    if (name == "" or email == "") { return #error("Name and email are required.") };
    let entry : WaitlistEntry = {
      name;
      email;
      timestamp = Time.now();
    };
    waitlist.add(entry);
    #success("Successfully joined the waitlist.");
  };

  public shared ({ caller }) func submitContact(name : Text, email : Text, message : Text) : async Result {
    if (name == "" or email == "") { return #error("Name and email are required.") };
    let contactMessage : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactMessages.add(contactMessage);
    #success("Contact message submitted successfully.");
  };

  public query ({ caller }) func getPreOrders() : async [PreOrder] {
    preOrders.toArray().sort();
  };

  public query ({ caller }) func getWaitlist() : async [WaitlistEntry] {
    waitlist.toArray().sort();
  };

  public query ({ caller }) func getContactMessages() : async [ContactMessage] {
    contactMessages.toArray().sort();
  };
};
