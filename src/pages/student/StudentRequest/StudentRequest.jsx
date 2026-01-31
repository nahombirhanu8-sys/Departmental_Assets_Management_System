import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./StudentRequest.module.css";
import { organizationService } from "../../../services/organizationService";
import { assetService } from "../../../services/assetService";
import api from "../../../api/api"; // Importing raw api to allow custom fetching if needed

const StudentRequest = () => {
  const [searchParams] = useSearchParams();
  const urlAssetId = searchParams.get("assetId");

  const [assets, setAssets] = useState([]);
  const [selectedAssetId, setSelectedAssetId] = useState("");
  const [reason, setReason] = useState("");
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [returnDate, setReturnDate] = useState("");
  const [trackingNumber, setTrackingNumber] = useState(null);
  const [loading, setLoading] = useState(false);

  // Derived state to find selected asset object
  const selectedAsset = assets.find(a => a.id == selectedAssetId);

  // Initial load: Departments
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const deptData = await organizationService.getAllUnits();
        setDepartments(deptData);
        if (deptData.length > 0 && !departmentId) {
          // Optionally select first department, or leave empty
        }
      } catch (error) {
        console.error("Failed to fetch departments", error);
      }
    };
    fetchDepartments();
  }, []);

  // Fetch Assets usage API filtering when Department changes
  useEffect(() => {
    const fetchAssets = async () => {
      if (!departmentId) {
        setAssets([]);
        return;
      }
      try {
        // Using direct API call to support filtering if service doesn't expose it easily, 
        // or assuming assetService.getAllAssets() can take params if updated.
        // Here we use the raw API client for the specific filter requested:
        const data = await api.get(`/assets?organizationalUnitId=${departmentId}`);
        setAssets(data);
      } catch (error) {
        console.error("Failed to fetch assets", error);
        setAssets([]);
      }
    };
    fetchAssets();
  }, [departmentId]);

  // Handle URL Pre-selection
  useEffect(() => {
    if (urlAssetId && departments.length > 0) {
      // If we have an asset ID from URL, we need to find which department it belongs to
      // This might require fetching the asset details first
      const loadTargetAsset = async () => {
        try {
          const asset = await assetService.getAssetById(urlAssetId);
          if (asset) {
            if (asset.organizationalUnitId) {
              setDepartmentId(asset.organizationalUnitId);
            } else if (asset.organizationalUnit && asset.organizationalUnit.id) {
              setDepartmentId(asset.organizationalUnit.id);
            }
            setSelectedAssetId(asset.id);
          }
        } catch (e) {
          console.error("Failed to load target asset", e);
        }
      };
      loadTargetAsset();
    }
  }, [urlAssetId, departments]);


  // Ensure we don't request more than available
  useEffect(() => {
    if (selectedAsset) {
      if (quantity > selectedAsset.quantity) {
        setQuantity(selectedAsset.quantity > 0 ? 1 : 0);
      }
    }
  }, [selectedAsset, quantity]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAssetId) {
      alert("Please select an asset");
      return;
    }

    // Validation
    if (selectedAsset && quantity > selectedAsset.quantity) {
      alert(`Cannot request more than available quantity (${selectedAsset.quantity})`);
      return;
    }

    // Format date to dd/MM/yyyy for backend
    let formattedDate = returnDate;
    if (returnDate) {
      const [year, month, day] = returnDate.split('-');
      formattedDate = `${day}/${month}/${year}`;
    }

    setLoading(true);
    try {
      const response = await assetService.requestAsset(selectedAssetId, {
        quantity: quantity,
        reason: reason,
        expectedReturnDate: formattedDate
      });

      // The backend returns the created request object with trackingNumber
      if (response && response.trackingNumber) {
        setTrackingNumber(response.trackingNumber);
        alert("Request submitted successfully!");
      } else {
        alert("Request submitted successfully! (No tracking number returned)");
      }

      setReason("");
      setReturnDate("");
      setQuantity(1);
      setSelectedAssetId("");
    } catch (error) {
      console.error("Request failed", error);
      alert("Failed to submit request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Make Borrow Request</h2>

      <button
        className={styles.btnSecondary}
        style={{ marginBottom: '1rem' }}
        onClick={() => window.location.href = '/track'}
      >
        Track a Request
      </button>

      {trackingNumber ? (
        <div className={styles.successMessage} style={{ backgroundColor: '#d4edda', color: '#155724', padding: '1rem', borderRadius: '5px', marginBottom: '1rem' }}>
          <h3>Request Submitted Successfully!</h3>
          <p>Your Request Tracking Number is:</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '0.5rem' }}>
            <code style={{ fontSize: '1.2rem', fontWeight: 'bold', backgroundColor: '#fff', padding: '0.2rem 0.5rem', borderRadius: '3px' }}>
              {trackingNumber}
            </code>
            <button
              onClick={() => {
                navigator.clipboard.writeText(trackingNumber);
                alert("Copied to clipboard!");
              }}
              style={{ padding: '0.2rem 0.5rem', cursor: 'pointer' }}
            >
              Copy
            </button>
          </div>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Please save this number to track your request status.
          </p>
          <button
            onClick={() => setTrackingNumber(null)}
            style={{ marginTop: '1rem', padding: '0.5rem 1rem', cursor: 'pointer', backgroundColor: '#155724', color: 'white', border: 'none', borderRadius: '3px' }}
          >
            Make Another Request
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div>
            <label className={styles.label}>Faculty / Department</label>
            <select
              className={styles.select}
              id="department"
              value={departmentId}
              onChange={(e) => {
                setDepartmentId(e.target.value);
                setSelectedAssetId(""); // Reset asset selection when dept changes
              }}
              required
            >
              <option value="">-- Select Department --</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={styles.label}>Select Asset</label>
            <select
              className={styles.select}
              id="asset"
              value={selectedAssetId}
              onChange={(e) => setSelectedAssetId(e.target.value)}
              required
              disabled={!departmentId}
            >
              <option value="">-- Choose an Asset --</option>
              {assets.map(asset => (
                <option key={asset.id} value={asset.id} disabled={asset.quantity === 0} data-available={asset.quantity}>
                  {asset.name} ({asset.quantity > 0 ? `Qty: ${asset.quantity}` : 'Out of Stock'})
                </option>
              ))}
            </select>
            {departmentId && assets.length === 0 && (
              <p className={styles.helperText} style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.25rem' }}>
                No assets found for this department.
              </p>
            )}
          </div>

          <div>
            <label className={styles.label}>Quantity</label>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <input
                type="number"
                id="quantity"
                min="1"
                max={selectedAsset ? selectedAsset.quantity : 1}
                className={styles.input}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                required
                disabled={!selectedAsset || selectedAsset.quantity === 0}
              />
              {selectedAsset && (
                <span style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>
                  Max available: {selectedAsset.quantity}
                </span>
              )}
            </div>
          </div>

          <div>
            <label className={styles.label}>Expected Return Date</label>
            <input
              type="date"
              name="expectedReturnDate"
              lang="en-GB"
              className={styles.input}
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label className={styles.label}>Reason</label>
            <textarea
              className={styles.textarea}
              rows="3"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            />
          </div>

          <button className={styles.btnPrimary} type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      )}
    </div>
  );
};

export default StudentRequest;
