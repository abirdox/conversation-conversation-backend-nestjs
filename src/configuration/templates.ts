import dayjs from 'dayjs'
import { ORG_FIRST_ADDRESS_LINE_EN, ORG_NAME_EN, ORG_SECOND_ADDRESS_LINE_EN } from "./consts"

export const otpMailTemplate = (OTP: string) => {
    return (
        `
            <div style="font-family: Helvetica,Arial,sans-serif;min-width:600px;overflow:auto;line-height:2;background-color:#f7f7f7;margin:20px;">
                <div style="margin:50px;padding:50px;background-color:#ffffff;border-radius:10px">
                    <div style="border-bottom:1px solid #eee">
                        <a href="" style="font-size:1.4em;color: #00466a;text-decoration:none;font-weight:600">${ORG_NAME_EN}</a>
                    </div>
                    <p style="font-size:1.1em">Hi,</p>
                    <p>Thank you for choosing ${ORG_NAME_EN}. Use the following OTP to complete your Sign Up procedures. OTP is valid for 5 minutes</p>
                    <h2 style="background: #00466a;margin: 0 auto;width: max-content;padding: 0 10px;color: #fff;border-radius: 4px;">${OTP}</h2>
                    <p style="font-size:0.9em;">Regards,<br />${ORG_NAME_EN}</p>
                    <hr style="border:none;border-top:1px solid #eee" />
                    <div style="float:right;padding:20px;margin-top:50px;color:#00466a;font-size:0.8em;line-height:1;font-weight:300">
                        <p>${ORG_NAME_EN}</p>
                        <p>${ORG_FIRST_ADDRESS_LINE_EN}</p>
                        <p>${ORG_SECOND_ADDRESS_LINE_EN}</p>
                        <p>${dayjs(new Date(), 'DD MMM, YYYY')}</p>
                    </div>
                </div>
            </div>
        `
    )
}