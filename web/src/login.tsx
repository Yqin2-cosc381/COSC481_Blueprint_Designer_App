import { Modal, Button, Input, Label, Form } from "@heroui/react";
import { useAppStore } from "./store";
import { useActionState } from "react";

export default function LoginPopup() {
    const { error, isLoginOpen, closeLogin, login,setUser } = useAppStore();
    const handleLogin = async (_prevState: any, formData: FormData) => {
        const data = Object.fromEntries(formData);
        const result = await login(data);
        console.log(result)
        setUser({username:data.user, email:null})
        return { success: result.success }; // This becomes the new 'state'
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
                                    <Input required id="input-type-user" placeholder="Please Enter User Name(len 3-50)" name="user" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label htmlFor="input-type-password">Password</Label>
                                    <Input required id="input-type-password" placeholder="At Least Len 8" type="password" name="password" />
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
