import { Modal, Button, Input, Label, Form } from "@heroui/react";
import { useAppStore } from "./store";
import { useActionState } from "react";
import axois_api from './service/axios_instance'
const API_URL = import.meta.env.VITE_API_URL;

export default function LoginPopup() {
    const { error, isLoginOpen, closeLogin, login,setUser } = useAppStore();
    const handleLogin = async (_prevState: any, formData: FormData) => {
        const data = Object.fromEntries(formData);
        const result = await login({
            username:data.user,
            password:data.password
        });
        console.log(result)
        if (result.success){
            const profile = await axois_api.post(`${API_URL}/profile`)
            console.log(profile)
            setUser({username:profile?.data?.username, alias:profile?.data?.alias})
            return { success: result.success }; // This becomes the new 'state'
        }
        return { success: false };
    };
    const [state, formAction, isPending] = useActionState(handleLogin, null);

    return (
        <Modal isOpen={isLoginOpen} onOpenChange={closeLogin} >
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Icon className="bg-default text-foreground">
                            </Modal.Icon>
                            <Modal.Heading>Login to Your Account</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <Form action={formAction}>
                                <div className="flex flex-col gap-1">
                                    <Label htmlFor="input-type-user">UserName</Label>
                                    <Input required id="input-type-user" placeholder="Please Enter Your Email Address" name="user" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label htmlFor="input-type-password">Password</Label>
                                    <Input required id="input-type-password" placeholder="Your Password" type="password" name="password" />
                                </div>
                                <div className="flex gap-2 py-3">
                                    <Button
                                        type="submit"
                                        variant="primary"
                                    >
                                        {isPending ? "Login..." : "Login"}
                                    </Button>

                                    {state !== null && (
                                        state.success ? (
                                            <p className="text-green-500 text-sm font-medium text-center">
                                                Login Sucessfully!
                                            </p>
                                        ) : (
                                            <p className="text-red-500 text-sm font-medium text-center">
                                                {error? error:"Username or password doesn't match !"}
                                            </p>
                                        )
                                    )}
                                </div>
                            </Form>
                        </Modal.Body>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
