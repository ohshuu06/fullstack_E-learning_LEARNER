import pool from "../config/db.js";

export const findLearnerByAccountNumber = async (accountNumber) => {
  const [rows] = await pool.query(
    `SELECT l.*, a.Account_Username, a.Account_Roles, a.Account_Status, a.Account_Password
     FROM Learner l
     JOIN Accounts a ON a.Account_Number = l.Account_Number
     WHERE l.Account_Number = ?
     LIMIT 1`,
    [accountNumber]
  );
  return rows[0] || null;
};

export const updateLearnerProfile = async (accountNumber, fullName) => {
  await pool.query(
    `UPDATE Learner SET Learner_Full_Name = ? WHERE Account_Number = ?`,
    [fullName, accountNumber]
  );
};

export const updateAccountPassword = async (accountNumber, hashedPassword) => {
  await pool.query(
    `UPDATE Accounts SET Account_Password = ? WHERE Account_Number = ?`,
    [hashedPassword, accountNumber]
  );
};