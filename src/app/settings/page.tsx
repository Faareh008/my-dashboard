'use client';

import { useState } from 'react';

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <div className="bg-white shadow p-6 rounded">
        <h2 className="text-lg font-semibold mb-2">Preferences</h2>
        <div className="flex items-center justify-between mt-4">
          <span>Enable Email Notifications</span>
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={() => setEmailNotifications(!emailNotifications)}
            className="w-5 h-5"
          />
        </div>
      </div>
    </div>
  );
}
